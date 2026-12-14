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
| [USAGE](docs/USAGE.md) | 中文日常维护入口：本地运行、内容更新、发布检查 |
| [Architecture](docs/architecture.md) | Components, boundaries and source-of-truth |
| [Content](docs/content.md) | 双语履历、博客、项目、SEO 和 PDF |
| [CI/CD](docs/cicd.md) | Build, review, release and rollback |
| [Operations](docs/operations.md) | DNS, TLS, smoke checks and incident runbook |
| [Security](docs/security.md) | Dependency review, security findings and exposure |
| [Interview](docs/interview.md) | Explain the portfolio and its evidence |
| [Learning](docs/LEARNING.md) | Improve the portfolio without inflating claims |
| [Changelog](docs/changelog.md) | Material design and maintenance changes |

## Content and generated files

Shared facts: `content/profile.json`; localized copy: `content/en.json`, `content/zh.json`; articles: `content/blog/`. PDF layout: `scripts/resume_layout.py`. The generator creates the CV, social image and sitemap in the site's `public/` directory. Do not edit generated exports directly. Keep personal data limited to what is intended for public release.

The public portfolio documents actual work, not planned achievements. Security scans run separately from release builds. See the security runbook for known dependency risk.
