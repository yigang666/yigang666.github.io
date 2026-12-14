# Security maintenance

Static export avoids an application server in production; it does not eliminate browser, dependency, build-chain, account, or domain risk.

## Current snapshot (2026-12-14)

The security scan for commit c0cd0c9d4b4d42fb870afca99d3ef3ea25f1e4af had successful CodeQL and failed npm audit. The audit reported 8 vulnerabilities (3 moderate, 4 high, 1 critical), including Next.js 14.2.5 and transitive dependencies. This is a dated tool report, not proof of exploitability or current count. Some advisories involve Next.js server capabilities not deployed in the static export. Build-chain and any relevant client-side risks still require review. Source: [Security Scan](https://github.com/yigang666/yigang666.github.io/actions/runs/49290530330). The release build succeeded separately.

## Dependency triage

```sh
cd site/nextjs-terminal-site
npm ci
npm audit
npm audit --json > /tmp/portfolio-audit.json
npm outdated
```

Identify affected packages, dependency paths, advisory scope, compatible fixed versions, and whether the static site or build environment uses the affected feature. Review lockfile updates and rerun build. Never use npm audit fix --force or --legacy-peer-deps just to achieve a green check. Do not misrepresent a failed scan as resolved.

React / React DOM and matching types must be upgraded together with a compatible Next.js release. Tailwind 4 requires PostCSS and CSS migration; TypeScript 7 failed detection with current Next.js. ReportLab 5 and Pillow versions must be tested together. Seven earlier PRs were approved and merged; failed major updates were reviewed with change requests. Check current PR head and CI before any later merge, because Dependabot may rebase.

## Account, data and supply chain

Use MFA and least privilege for GitHub and Cloudflare. Keep tokens and credentials out of repository and logs. Review public profile fields and articles; a public repository's history may retain old content even after removal from main. Revoke exposed secrets immediately, then evaluate history remediation. Never publish employer internal records or identifying roster data. Blog Markdown may contain raw HTML; trust only reviewed content.

CodeQL and npm audit run independently from deployment; they are not enforced release gates. Check both. A framework upgrade to a supported, patched version is a priority, but requires a dedicated compatibility migration and visual verification. Do not claim this upgrade has been completed.
