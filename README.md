# liyigang.org — Engineering Portfolio

Bilingual portfolio for Yigang Li, a system engineer in Singapore with a software engineering background. Live: https://liyigang.org

## Production architecture

Next.js static export → GitHub Actions build → GitHub Pages; Cloudflare manages the custom domain and DNS. Docker, Nginx and Terraform are deliberately not part of this site; prior experiments remain in Git history. Cloudflare DNS is maintained separately.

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
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r scripts/requirements-assets.txt
python scripts/generate_portfolio_assets.py
cd site/nextjs-terminal-site
npm ci
npm run dev
npm run build
```

The static export is `out/`. Pull requests run the build and export checks; pushes to main deploy the same build artifact and check the production URLs. CodeQL and npm audit run separately. Do not modify production DNS unless deliberately changing the domain.

The CI build generates `resume.pdf`, `social.png` and `sitemap.xml` from the same content files before static export. No extra runtime service is required.

## Selected project cases

The portfolio includes the actual DNS migration case, the initialised infrastructure lab repository, the roster planner, and Thought Engine. Project claims distinguish documented tests, planned work, and live deployments.
