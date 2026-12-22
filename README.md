# LUXEN

An original camera-brand landing page built with Next.js static export. This repository contains the LUXEN website and brand presentation, not an Android camera application or camera-processing source code.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
```

Next.js exports the static website to `out/`.

## GitHub Pages deployment

The workflow at `.github/workflows/deploy-pages.yml` builds and deploys the site automatically whenever you push to `main`, or when you run it manually from the Actions tab.

1. In **Settings → Pages**, set the deployment source to **GitHub Actions**.
2. Open **Actions** and monitor **Build and deploy LUXEN**.
3. Once deployment succeeds, the website will be available at https://aryaexeuyf.github.io/LUXEN/.

The workflow uses Node.js 22, installs dependencies with npm, runs `next build`, uploads the `out/` directory, and publishes it through GitHub Pages. The repository-specific base path is configured as `/LUXEN`.

## Project structure

```text
.github/workflows/deploy-pages.yml
app/
  globals.css
  layout.jsx
  page.jsx
public/
  .nojekyll
.gitignore
LICENSE
next.config.mjs
package.json
```

## License

This original LUXEN website project is released under the MIT License. See [LICENSE](LICENSE).
