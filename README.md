# liyigang.org — Engineering Portfolio

Bilingual portfolio for Yigang Li, a system engineer in Singapore with a software engineering background. Live: https://liyigang.org

## Production architecture

Next.js static export → GitHub Actions build → GitHub Pages; Cloudflare manages the custom domain and DNS. The container and Terraform files are optional experiments, not the production runtime.

## Language routes

English is the default at `/`, `/resume/`, `/projects/`, `/blog/`, `/contact/`. Chinese uses the corresponding `/zh/` paths. URLs determine language at build time; no browser preference overrides shared links.

## Updating content

- `content/profile.json`: shared identity, contact links, employment and education dates, certification, technologies, project links and article metadata.
- `content/en.json`: English copy keyed by stable IDs.
- `content/zh.json`: Chinese copy keyed by the same IDs.
- `content/blog/<slug>.en.md`, `<slug>.zh.md`: optional independent translations. Legacy `<slug>.md` is Chinese.

Edit factual data once, edit translations separately, and run the build. Missing required translations for core pages fail the build. The blog supports single-language posts with explicit fallback notices.

## Development

```bash
cd site/nextjs-terminal-site
npm ci
npm run dev
npm run build
```

The static export is `out/`. Pull requests run Build; successful main builds deploy to GitHub Pages. Do not apply Terraform against the live domain without first reconciling existing DNS state.
