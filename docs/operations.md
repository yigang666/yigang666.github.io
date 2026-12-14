# Operations and incident runbook

## Normal checks

```sh
curl -IL https://liyigang.org/
curl -IL https://liyigang.org/zh/
curl -fsSL https://liyigang.org/resume.pdf -o /tmp/portfolio-resume.pdf
file /tmp/portfolio-resume.pdf
curl -fsSL https://liyigang.org/sitemap.xml
dig liyigang.org NS +short
dig liyigang.org A +short
dig www.liyigang.org CNAME +short
```

Check /resume/, /projects/, /blog/ and their /zh/ counterparts, footer contact links and legacy /contact/ redirects, all four case studies, and the PDF. A 200 response only establishes that a URL responds, not that the content is correct. Check desktop and mobile layout, language switch, keyboard navigation and PDF extraction.

## DNS and HTTPS

Cloudflare is the DNS provider and GitHub Pages serves the site. Check GitHub repository Settings → Pages for Source (GitHub Actions), custom domain and HTTPS. Verify domain ownership and required DNS records using current GitHub Pages official documentation. Do not copy historical IP values into production without checking official requirements. Cloudflare dashboard and proxy/TLS state were not independently inspected for this handbook.

Troubleshoot by comparing the answers from authoritative nameservers and a recursive resolver:

```sh
dig liyigang.org NS +short
dig @1.1.1.1 liyigang.org A
dig @8.8.8.8 liyigang.org A
# Replace the placeholder with one NS returned by the first command:
dig @<authoritative-nameserver> liyigang.org A
curl -vI https://liyigang.org/
```

An apex A/AAAA problem, www CNAME issue, stale cache, or Pages certificate provisioning issue must be distinguished before making changes. Do not turn off HTTPS or weaken TLS merely to resolve an error. Save a private DNS configuration snapshot before any deliberate migration. Do not add or remove records unnecessarily.

## Failure triage

| Symptom | First checks | Recovery |
| --- | --- | --- |
| Build fails | Actions first failed step | Fix JSON keys, dependencies, TypeScript, or generator |
| PDF overflow | Python error / preview | Adjust validated layout or content, regenerate |
| Old content | deployed SHA, Pages run, cache | Confirm new successful deployment; hard reload/download |
| Route 404 | out/ directory, static paths, locale | Correct route generation and rebuild |
| DNS resolution failure | authoritative vs recursive records | Restore correct DNS after verification |
| HTTPS error | Pages custom domain, certificate, DNS | Correct configuration, do not disable TLS |
| Security scan red | separate scan logs | Triage advisories; do not equate build with security |

Record incident time, impact, affected URL, last good commit, findings, action, validation, and root-cause confidence. Never publish secrets or internal production data.

## Ownership and recurring maintenance

Keep repository access and account MFA current. Verify domain registration renewal and DNS ownership privately. Back up the repository (including history) and DNS records. Generated assets are reproducible from source; GitHub Actions logs and external DNS settings are not guaranteed to be retained indefinitely. See the release and rollback section below.

## Release, review and rollback

### Actual workflow

Build triggers on pushes and PRs targeting main. The build job uses read-only contents permission. Checkout → Node 20 (npm cache keyed by lockfile) → Python 3.12 → pinned Python packages and asset generation → npm ci → next build → non-empty files, bilingual case routes, contact anchors and exclusion of legacy contact routes from sitemap → upload Pages artifact. Deployment runs only for a successful build on a main push, with pages:write / id-token:write and github-pages environment. The deploy job checks HTTPS English and Chinese home pages and the PDF signature with curl. Security Scan triggers independently on main and Sundays at 00:00 UTC (08:00 Singapore).

### PR runbook

```sh
git switch main
git pull --ff-only
git switch -c update/short-description
# edit files, build and inspect locally
git diff --check
git add <changed-files>
git commit -m "content: describe change"
git push -u origin HEAD
```

Open a PR on GitHub. Review changed files, lockfile provenance, scope and CI on the exact head SHA; ensure no unrelated personal data or secrets. Approve only when required tests pass; request changes for known failures. Check that the base has not materially changed; dependent updates may need rebasing and retesting. For ordinary content changes, squash merge or merge commit are both acceptable; use meaningful commit messages. Do not force-push main.

### Production verification

In Actions open latest main Build run and confirm Install & Build and Deploy Pages both succeeded. A skipped Deploy Pages on a PR is expected. Compare run head SHA with the intended main commit. After deployment, check all routes and links using the normal checks above. PR CI alone does not prove production deployment. Independent CodeQL or npm audit failures may coexist with successful deployment.

### Recovery

If a recent change breaks the site, identify the bad commit and last verified release using Actions and git log. Prefer a new revert commit via PR; do not reset remote history. Example for a regular commit:

```sh
git switch main
git pull --ff-only
git switch -c fix/revert-bad-release
git revert <bad-commit-sha>
git push -u origin HEAD
```

For a merge commit, inspect parents and use git revert -m 1 only when main is parent 1. Resolve conflicts, rebuild, merge, and check production. A failed build normally leaves the last deployed site intact. A post-deploy smoke failure may mean new content is already live: verify before reverting. If GitHub Pages is unavailable, check its status/settings before touching DNS.

### Improvement backlog

Pin third-party Actions to audited commit SHAs when practical; reduce overlapping main builds with appropriate workflow concurrency; add visual regression and link checks; add a compatible framework security migration. These are proposals, not currently enforced features.

## Security and dependency maintenance

Static export avoids an application server in production; it does not eliminate browser, dependency, build-chain, account, or domain risk.

### Current snapshot (2026-12-14)

The security scan for commit c0cd0c9d4b4d42fb870afca99d3ef3ea25f1e4af had successful CodeQL and failed npm audit. The audit reported 8 vulnerabilities (3 moderate, 4 high, 1 critical), including Next.js 14.2.5 and transitive dependencies. This is a dated tool report, not proof of exploitability or current count. Some advisories involve Next.js server capabilities not deployed in the static export. Build-chain and any relevant client-side risks still require review. Source: [Security Scan](https://github.com/yigang666/yigang666.github.io/actions/runs/49290530330). The release build succeeded separately.

### Dependency triage

```sh
cd site/nextjs-terminal-site
npm ci
npm audit
npm audit --json > /tmp/portfolio-audit.json
npm outdated
```

Identify affected packages, dependency paths, advisory scope, compatible fixed versions, and whether the static site or build environment uses the affected feature. Review lockfile updates and rerun build. Never use npm audit fix --force or --legacy-peer-deps just to achieve a green check. Do not misrepresent a failed scan as resolved.

React / React DOM and matching types must be upgraded together with a compatible Next.js release. Tailwind 4 requires PostCSS and CSS migration; TypeScript 7 failed detection with current Next.js. ReportLab 5 and Pillow versions must be tested together. Seven earlier PRs were approved and merged; failed major updates were reviewed with change requests. Check current PR head and CI before any later merge, because Dependabot may rebase.

### Account, data and supply chain

Use MFA and least privilege for GitHub and Cloudflare. Keep tokens and credentials out of repository and logs. Review public profile fields and articles; a public repository's history may retain old content even after removal from main. Revoke exposed secrets immediately, then evaluate history remediation. Never publish employer internal records or identifying roster data. Blog Markdown may contain raw HTML; trust only reviewed content.

CodeQL and npm audit run independently from deployment; they are not enforced release gates. Check both. A framework upgrade to a supported, patched version is a priority, but requires a dedicated compatibility migration and visual verification. Do not claim this upgrade has been completed.
