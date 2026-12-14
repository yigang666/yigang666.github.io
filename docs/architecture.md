# Architecture

Production: static Next.js Pages Router export to GitHub Pages. Cloudflare supplies authoritative DNS for liyigang.org; the GitHub Pages custom domain and HTTPS are managed in the Pages settings. No application server, container, database or proxy is required.

Shared facts live in content/profile.json. Locale copy lives in en.json and zh.json. Build generates the CV, social image and sitemap, then exports the English root and Chinese /zh routes. The same Pages artifact is deployed from main. See README and USAGE for commands.
