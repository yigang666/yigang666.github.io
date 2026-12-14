# Interview guide

## 60-second overview

I built and maintain a bilingual, static engineering portfolio on GitHub Pages. It uses a shared source of factual career data and separate English and Chinese copy, with Next.js static export. GitHub Actions generates an English PDF CV, social sharing image and sitemap, validates the exported routes, and deploys the same artifact to GitHub Pages. Cloudflare provides DNS for my custom domain. I kept the production architecture small because it does not need a database or runtime server.

## Evidence to show

1. Open the homepage and switch language, then download the generated CV. Explain the single source of truth and build-time generation.
2. Open the DNS migration case. Explain the InvalidDNSError symptom, apex lookup and authoritative-vs-recursive comparisons. Do not claim the precise original root cause was confirmed.
3. Show Actions: a PR build, successful main deployment and independent security check. Explain why a successful build does not prove security compliance.
4. Show the actual project README and case studies. Distinguish source projects, initialized labs, and deployed applications. Do not present a roadmap as hands-on completed work.
5. Explain PR review: compatible updates can merge; breaking framework upgrades require coordinated migration, test evidence and rollback.

## Design questions to prepare

- Why static export rather than a VM? No runtime application requirement, simple hosting and reproducible releases; trade-off is build on content changes.
- Why separate locales? Stable URLs, direct sharing, indexing; translation effort remains.
- What happens if deployment fails? Inspect build/deploy logs, verify last good release, revert through Git and redeploy.
- How do you validate DNS? Compare authoritative and recursive answers, then HTTP/TLS; do not confuse DNS with hosting.
- What would you improve? Dependency upgrades, browser/link validation, explicit release controls and completed infrastructure labs with evidence.

The strongest signal is the ability to explain your own design, operations and limitations. Do not claim a Kubernetes, container, backend or Terraform production system for this website.
