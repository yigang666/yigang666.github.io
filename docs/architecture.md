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
- Pages Router: English root, Chinese /zh/ mirrors, static project and article routes; four primary navigation items and compatibility-only contact routes. next.config.js uses output: export, trailingSlash: true, images.unoptimized: true.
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

Static hosting removes runtime server administration and simplifies recovery, but content changes require rebuilds; there is no CMS or dynamic API. English and Chinese URLs are explicit, not browser preferences. Build checks include file existence, contact anchor and sitemap checks, and HTTP smoke tests, not end-to-end visual validation. No external DNS account access or production proxy mode is asserted by this document. Dependency security and compatibility remain important even when server-only features are not deployed.

## Interview and improvement guidance

### 60-second overview

I built and maintain a bilingual, static engineering portfolio on GitHub Pages. It uses a shared source of factual career data and separate English and Chinese copy, with Next.js static export. GitHub Actions generates an English PDF CV, social sharing image and sitemap, validates the exported routes, and deploys the same artifact to GitHub Pages. Cloudflare provides DNS for my custom domain. I kept the production architecture small because it does not need a database or runtime server.

### Evidence to show

1. Open the homepage, review the core competencies and selected projects, switch language, then download the generated CV. Explain the single source of truth and build-time generation.
2. Open the DNS migration case. Explain the InvalidDNSError symptom, apex lookup and authoritative-vs-recursive comparisons. Do not claim the precise original root cause was confirmed.
3. Show Actions: a PR build, successful main deployment and independent security check. Explain why a successful build does not prove security compliance.
4. Show the actual project README and case studies. Distinguish source projects, initialized labs, and deployed applications. Do not present a roadmap as hands-on completed work.
5. Explain PR review: compatible updates can merge; breaking framework upgrades require coordinated migration, test evidence and rollback.

### Design questions to prepare

- Why static export rather than a VM? No runtime application requirement, simple hosting and reproducible releases; trade-off is build on content changes.
- Why separate locales? Stable URLs, direct sharing, indexing; translation effort remains.
- What happens if deployment fails? Inspect build/deploy logs, verify last good release, revert through Git and redeploy.
- How do you validate DNS? Compare authoritative and recursive answers, then HTTP/TLS; do not confuse DNS with hosting.
- What would you improve? Dependency upgrades, browser/link validation, explicit release controls and completed infrastructure labs with evidence.

The strongest signal is the ability to explain your own design, operations and limitations. Do not claim a Kubernetes, container, backend or Terraform production system for this website.

Prioritize clarity, correctness and evidence over technology count.

- Keep the homepage concise; lead with infrastructure operations, automation, incident response and the RHCSA credential.
- Keep the English CV up to date and readable in one A4 page.
- Add completed engineering labs only after reproducible steps, actual sanitized outputs, root cause, fix and validation are recorded. Use the separate cloud-infrastructure-labs repository.
- Treat interview case studies as problem → constraints → approach → evidence → lessons. Avoid invented metrics or employer-private details.
- Review dependency advisories and migrate the framework deliberately; keep React/Next.js versions compatible.
- Add visual regression, link checking and an explicit release checklist before introducing features.

Do not add a dashboard, database, animation system or CMS without a concrete user need. The portfolio is not a substitute for hands-on infrastructure practice.
