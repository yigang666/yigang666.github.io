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

Check /resume/, /projects/, /blog/, /contact/ and their /zh/ counterparts, all four case studies, and the PDF. A 200 response only establishes that a URL responds, not that the content is correct. Check desktop and mobile layout, language switch, keyboard navigation and PDF extraction.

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

Keep repository access and account MFA current. Verify domain registration renewal and DNS ownership privately. Back up the repository (including history) and DNS records. Generated assets are reproducible from source; GitHub Actions logs and external DNS settings are not guaranteed to be retained indefinitely. See cicd.md for rollback.
