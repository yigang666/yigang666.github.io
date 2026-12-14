# Portfolio maintenance

Public English site: https://liyigang.org/  
Chinese site: https://liyigang.org/zh/

## Local preview

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r scripts/requirements-assets.txt
python scripts/generate_portfolio_assets.py
cd site/nextjs-terminal-site
npm ci
npm run dev
```

## Content updates

Edit `content/profile.json` for shared facts and links. Edit `content/en.json` and `content/zh.json` for localized content, keeping the same stable IDs. Blog metadata lives in profile.json and localized title/summary entries use the slug as key. Articles may have separate `.en.md` and `.zh.md` files; legacy default Markdown is Chinese.

Run `npm run build` and check the generated English and Chinese routes before merging. The resume page supports a generated English PDF download and browser print/save as PDF. Regenerate the PDF, sharing image and sitemap from the JSON with `python scripts/generate_portfolio_assets.py`; CI does this automatically. The Build workflow deploys successful main builds and checks live URLs. Keep Cloudflare DNS and GitHub Pages custom domain unchanged unless intentionally migrating infrastructure.

Exact role-transition dates should be checked against the current LinkedIn profile before publication.
