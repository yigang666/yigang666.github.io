#!/usr/bin/env python3
"""Translate markdown lines with the Azure Translator REST API."""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

BATCH_PAUSE_SEC = 0.3
CHUNK_CHAR_LIMIT = 4500
PLACEHOLDER_KEY = "PASTE_YOUR_KEY_HERE"
DEFAULT_REGION = "YOUR_REGION"
DEFAULT_ENDPOINT = "https://api.cognitive.microsofttranslator.com"
FRONTMATTER_KEY_RE = re.compile(r"^[a-zA-Z0-9_-]+:\s*$")


def extract_translatable(markdown: str) -> tuple[list[tuple[int, str]], list[str]]:
    """Split markdown into lines and collect text that should be translated.

    Skips fenced code blocks (toggled on lines that start with ```), empty
    lines, lines that start with http:// or https://, and pure frontmatter
    keys (``^[a-zA-Z0-9_-]+:\\s*$``).

    Returns (meta, texts). meta is ``(line_index, original_line)`` for each
    translatable line; texts is the same lines in send order.
    """
    lines = markdown.splitlines()
    meta: list[tuple[int, str]] = []
    texts: list[str] = []
    in_fence = False

    for index, line in enumerate(lines):
        stripped = line.strip()
        if stripped.startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        if stripped == "":
            continue
        if stripped.startswith("http://") or stripped.startswith("https://"):
            continue
        if FRONTMATTER_KEY_RE.match(stripped):
            continue
        meta.append((index, line))
        texts.append(line)

    return meta, texts


def chunk_texts(texts: list[str], limit: int = CHUNK_CHAR_LIMIT) -> list[list[str]]:
    """Batch texts into groups whose character counts stay under ``limit``."""
    chunks: list[list[str]] = []
    current: list[str] = []
    size = 0

    for text in texts:
        text_len = len(text)
        if current and size + text_len >= limit:
            chunks.append(current)
            current = []
            size = 0
        current.append(text)
        size += text_len

    if current:
        chunks.append(current)
    return chunks


def translate_batch(
    texts: list[str],
    *,
    endpoint: str,
    key: str,
    region: str,
    src: str,
    tgt: str,
) -> list[str]:
    """POST one batch. On failure, sleep 2 seconds and retry once."""
    query = urllib.parse.urlencode(
        {"api-version": "3.0", "from": src, "to": tgt}
    )
    url = f"{endpoint.rstrip('/')}/translate?{query}"
    body = json.dumps(
        [{"text": text} for text in texts],
        ensure_ascii=False,
    ).encode("utf-8")
    headers = {
        "Ocp-Apim-Subscription-Key": key,
        "Ocp-Apim-Subscription-Region": region,
        "Content-Type": "application/json",
        "X-ClientTraceId": hashlib.md5(body).hexdigest(),
    }

    def _post() -> list[str]:
        request = urllib.request.Request(url, data=body, headers=headers, method="POST")
        with urllib.request.urlopen(request, timeout=60) as response:
            payload = json.loads(response.read().decode("utf-8"))
        return [item["translations"][0]["text"] for item in payload]

    try:
        return _post()
    except (
        urllib.error.URLError,
        TimeoutError,
        json.JSONDecodeError,
        KeyError,
        IndexError,
        UnicodeError,
        ValueError,
    ) as first_error:
        print(f"batch failed ({first_error}); retrying in 2s", file=sys.stderr)
        time.sleep(2)
        try:
            return _post()
        except (
            urllib.error.URLError,
            TimeoutError,
            json.JSONDecodeError,
            KeyError,
            IndexError,
            UnicodeError,
            ValueError,
        ) as second_error:
            raise RuntimeError(f"translation request failed: {second_error}") from second_error


def rebuild(
    lines: list[str],
    meta: list[tuple[int, str]],
    translations: list[str],
) -> list[str]:
    """Splice translated strings back into the original lines by index."""
    updated = list(lines)
    for (index, _original), translated in zip(meta, translations):
        updated[index] = translated
    return updated


def _parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="Translate a markdown file with the Azure Translator API.",
    )
    parser.add_argument("--source", required=True, help="Source markdown file")
    parser.add_argument("--target", required=True, help="Translated markdown file")
    parser.add_argument(
        "--from",
        dest="src",
        default="zh",
        help="Source language code (default: zh)",
    )
    parser.add_argument(
        "--to",
        dest="tgt",
        default="en",
        help="Target language code (default: en)",
    )
    return parser


def main(argv: list[str] | None = None) -> int:
    argv = list(sys.argv[1:] if argv is None else argv)
    parser = _parser()
    if "--help" in argv or "-h" in argv:
        parser.parse_args(argv)
        return 0

    key = os.environ.get("AZURE_KEY", PLACEHOLDER_KEY)
    region = os.environ.get("AZURE_REGION", DEFAULT_REGION)
    endpoint = os.environ.get("AZURE_ENDPOINT", DEFAULT_ENDPOINT)
    if key == PLACEHOLDER_KEY:
        print(
            "error: AZURE_KEY is missing or still the placeholder PASTE_YOUR_KEY_HERE",
            file=sys.stderr,
        )
        return 1

    args = parser.parse_args(argv)

    try:
        with open(args.source, encoding="utf-8") as handle:
            original = handle.read()
    except OSError as exc:
        print(f"error: cannot read {args.source}: {exc}", file=sys.stderr)
        return 1

    lines = original.splitlines()
    meta, texts = extract_translatable(original)
    chunks = chunk_texts(texts)
    print(f"source: {args.source}")
    print(f"target: {args.target}")
    print(f"languages: {args.src} -> {args.tgt}")
    print(f"translatable lines: {len(texts)}")
    print(f"batches: {len(chunks)}")

    translated: list[str] = []
    for number, batch in enumerate(chunks, start=1):
        chars = sum(len(text) for text in batch)
        print(f"batch {number}/{len(chunks)}: {len(batch)} lines, {chars} chars")
        try:
            translated.extend(
                translate_batch(
                    batch,
                    endpoint=endpoint,
                    key=key,
                    region=region,
                    src=args.src,
                    tgt=args.tgt,
                )
            )
        except RuntimeError as exc:
            print(f"error: {exc}", file=sys.stderr)
            return 1
        if number < len(chunks):
            time.sleep(BATCH_PAUSE_SEC)

    if len(translated) != len(texts):
        print(
            f"error: expected {len(texts)} translations, got {len(translated)}",
            file=sys.stderr,
        )
        return 1

    output = "\n".join(rebuild(lines, meta, translated))
    if original.endswith("\n") or original == "":
        output += "\n"

    try:
        with open(args.target, "w", encoding="utf-8") as handle:
            handle.write(output)
    except OSError as exc:
        print(f"error: cannot write {args.target}: {exc}", file=sys.stderr)
        return 1

    print(f"wrote {args.target}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
