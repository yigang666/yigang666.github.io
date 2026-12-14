# liyigang.org | Engineering portfolio

A bilingual static portfolio for Yigang Li, a Singapore-based system engineer with software engineering and infrastructure operations experience.

**Website:** https://liyigang.org/ · [中文](https://liyigang.org/zh/) · [English CV](https://liyigang.org/resume.pdf)

## Engineering overview

Next.js Pages Router exports HTML, CSS, JavaScript and static assets. GitHub Actions builds and validates the export, then publishes it through GitHub Pages. Cloudflare manages DNS for the custom domain. No application server, database, container runtime or Terraform-managed production DNS is required.

```mermaid
flowchart LR
  A[Shared JSON + locale copy + Markdown] --> B[Asset generator]
  B --> C[Next.js static export]
  A --> C
  C --> D[CI checks]
  D --> E[GitHub Pages]
  F[Cloudflare DNS] --> E
```

## Quick start

Use Node.js 20 and Python 3.12 to match the current CI configuration. From the repository root:

```sh
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r scripts/requirements-assets.txt
python scripts/generate_portfolio_assets.py
cd site/nextjs-terminal-site
npm ci
npm run dev
```

Open http://localhost:3000. For a production-like local preview, run `npm run build` then `python -m http.server 8000 --directory out`. Static export does not require `next start`.

## Maintenance handbook

| Document | Purpose |
| --- | --- |
| [Architecture](docs/architecture.md) | Production design, source of truth, project evidence and interview walkthrough |
| [Usage](docs/USAGE.md) | 本地开发、双语内容、项目、博客及 PDF 维护 |
| [Operations](docs/operations.md) | CI/CD, review, release, rollback, DNS, incidents and security |

[Changelog](docs/changelog.md) records material changes. The site exposes four navigation items (About, Resume, Projects, Blog), with contact links in the footer. Previously shared contact URLs remain compatibility routes.

## Content and generated files

Shared facts: `content/profile.json`; localized copy: `content/en.json`, `content/zh.json`; articles: `content/blog/`. PDF layout: `scripts/resume_layout.py`. The generator creates the CV, social image and sitemap in the site's `public/` directory. Do not edit generated exports directly. Keep personal data limited to what is intended for public release.

The public portfolio documents actual work, not planned achievements. Security scans run separately from release builds. See the operations handbook for known dependency risk.
