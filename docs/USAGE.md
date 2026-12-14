# Portfolio maintenance

Public English site: https://liyigang.org/  
Chinese site: https://liyigang.org/zh/

## Local preview

```bash
cd site/nextjs-terminal-site
npm ci
npm run dev
```

## Content updates

Edit `content/profile.json` for shared facts and links. Edit `content/en.json` and `content/zh.json` for localized content, keeping the same stable IDs. Blog metadata lives in profile.json and localized title/summary entries use the slug as key. Articles may have separate `.en.md` and `.zh.md` files; legacy default Markdown is Chinese.

Run `npm run build` and check the generated English and Chinese routes before merging. The resume page supports browser print/save as PDF. GitHub Actions deploys successful main builds. Keep Cloudflare DNS and GitHub Pages custom domain unchanged unless intentionally migrating infrastructure.

Exact role-transition dates should be checked against the current LinkedIn profile before publication.
