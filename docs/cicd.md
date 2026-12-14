# CI/CD, review and rollback

## Actual workflow

Build triggers on pushes and PRs targeting main. The build job uses read-only contents permission. Checkout → Node 20 (npm cache keyed by lockfile) → Python 3.12 → pinned Python packages and asset generation → npm ci → next build → non-empty files and bilingual case-route checks → upload Pages artifact. Deployment runs only for a successful build on a main push, with pages:write / id-token:write and github-pages environment. The deploy job checks HTTPS English and Chinese home pages and the PDF signature with curl. Security Scan triggers independently on main and Sundays at 00:00 UTC (08:00 Singapore).

## PR runbook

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

## Production verification

In Actions open latest main Build run and confirm Install & Build and Deploy Pages both succeeded. A skipped Deploy Pages on a PR is expected. Compare run head SHA with the intended main commit. After deployment, check all routes and links using operations.md. PR CI alone does not prove production deployment. Independent CodeQL or npm audit failures may coexist with successful deployment.

## Recovery

If a recent change breaks the site, identify the bad commit and last verified release using Actions and git log. Prefer a new revert commit via PR; do not reset remote history. Example for a regular commit:

```sh
git switch main
git pull --ff-only
git switch -c fix/revert-bad-release
git revert <bad-commit-sha>
git push -u origin HEAD
```

For a merge commit, inspect parents and use git revert -m 1 only when main is parent 1. Resolve conflicts, rebuild, merge, and check production. A failed build normally leaves the last deployed site intact. A post-deploy smoke failure may mean new content is already live: verify before reverting. If GitHub Pages is unavailable, check its status/settings before touching DNS.

## Improvement backlog

Pin third-party Actions to audited commit SHAs when practical; reduce overlapping main builds with appropriate workflow concurrency; add visual regression and link checks; add a compatible framework security migration. These are proposals, not currently enforced features.
