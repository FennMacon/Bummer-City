# Bummer City Historical Society

React site built with Vite. Use Node.js 24 LTS and npm.

## Local development

Run `npm ci` with a checked-in lockfile. For the initial migration, run
`npm install` once and commit the generated package-lock.json after reviewing it.
Then run `npm start`. Keep the server on localhost.

## Checks

- `npm test` renders the homepage and all 16 sections.
- `npm run build` writes the static site to dist/.
- `npm run preview` serves that build locally. Check the banner, cards,
  dropdowns, return-to-home title and external links on desktop and mobile.
- `npm audit` checks the complete dependency tree, including build tools.

Keep node_modules, build and dist out of Git. Images live under src/img.
Tachyons and the navigation stylesheet supply the site styles.

## Publishing

The workflow checks pull requests and pushes to master and modernize/vite.
It saves the npm lockfile as a run artifact for review. A push alone does
not trigger the workflow's publish job.

Before publishing, confirm the live domain's hosting provider and the
configured Pages source and custom domain. The old gh-pages branch uses
a different base path from the original package.json. Do not change DNS
or switch the Pages source without confirming which deployment is live.

For GitHub Pages, use GitHub Actions as the source. With the lockfile committed
on master, run **Check site and optionally publish** on master and check
**Publish master to GitHub Pages**. Relative asset URLs support both the
domain root and a repository subpath. To roll back, revert the relevant
change on master and publish the previously verified version.
