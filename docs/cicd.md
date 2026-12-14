# CI/CD

Pull requests: install dependencies, generate static assets, build, validate expected exports, upload Pages artifact. Main pushes run the same build followed by a deploy job with Pages and OIDC permissions. The deployed site is checked with HTTP requests and the PDF signature is verified. CodeQL and npm audit run separately and are not a hard deployment gate. No deployment is performed on pull requests.
