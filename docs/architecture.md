# Architecture and design decisions

## Production topology

```mermaid
flowchart TD
  C[profile.json + en.json + zh.json + Markdown] --> A[Python asset generation]
  C --> N[Next.js Pages Router]
  A --> N
  N --> O[out/ static export]
  O --> V[Build checks]
  V --> P[GitHub Pages artifact]
  P --> G[GitHub Pages HTTPS]
  D[Cloudflare authoritative DNS] --> G
  U[Visitor browser] --> G
```

DNS resolves the domain; it does not run the application. The site is statically generated, not a server-rendered service in production. Do not claim Docker, Kubernetes, Nginx, database or Terraform production deployment.

## Components

- Next.js 14.2.5 / React 18.3.1 / TypeScript 5.5.3 / Tailwind 3.4.6 (snapshot; package.json and lockfile authoritative).
- Pages Router: English root, Chinese /zh/ mirrors, static project and article routes. next.config.js uses output: export, trailingSlash: true, images.unoptimized: true.
- lib/parseContent.ts joins shared facts with translation maps using stable IDs. Core missing translations fail the build. Blog metadata can fall back to the other locale.
- lib/articles.ts resolves translated Markdown, strips frontmatter and renders marked HTML. Articles are trusted repository input; never import untrusted HTML.
- lib/i18n.tsx derives language from URL, components/Seo.tsx builds canonical, hreflang and OG metadata. Domain constants also occur in the generator and deployment checks.
- lib/projectCases.ts holds three bilingual case studies; pages/projects/portfolio.tsx holds the DNS case.
- scripts/generate_portfolio_assets.py creates public/resume.pdf, social.png (1200 × 630) and sitemap.xml. resume_layout.py defines the A4 Times-family layout and rejects vertical overflow.
- .github/workflows/build.yml uses Node 20, Python 3.12 and an Ubuntu hosted runner. A single Pages artifact flows from build to deployment. security-scan.yml is independent.

## Repository map

```
content/
  profile.json       # shared facts
  en.json, zh.json   # localized copy
  blog/              # article bodies
scripts/
  generate_portfolio_assets.py
  resume_layout.py
  requirements-assets.txt
site/nextjs-terminal-site/
  pages/             # static routes incl. zh/
  components/        # shell/navigation/SEO
  lib/               # content parsing / locale / project cases
  styles/            # presentation
  public/            # static source + generated assets
  out/               # generated export, not source
.github/workflows/   # build/deploy and independent scan
docs/                # maintainer handbook
```

## Trade-offs and limitations

Static hosting removes runtime server administration and simplifies recovery, but content changes require rebuilds; there is no CMS or dynamic API. English and Chinese URLs are explicit, not browser preferences. Build checks are file-existence and HTTP smoke tests, not end-to-end visual validation. No external DNS account access or production proxy mode is asserted by this document. Dependency security and compatibility remain important even when server-only features are not deployed.
