# Bummer City Historical Society

React site built with Vite. Use Node.js 24 LTS and npm.

## Local development

Run `npm ci` to install the locked dependencies.
Then run `npm start`. Keep the server on localhost.

## Checks

- `npm test` renders the homepage and all 15 public sections.
- `npm run build` writes the static site to dist/.
- `npm run preview` serves that build locally. Check the banner, cards,
  dropdowns, return-to-home title and external links on desktop and mobile.
- `npm audit` checks the complete dependency tree, including build tools.

Keep node_modules, build and dist out of Git. Images live under src/img.
Tachyons and the navigation stylesheet supply the site styles.

## Publishing

The workflow checks pull requests and pushes to master and modernize/vite.
It installs the locked dependencies with `npm ci`. A push alone does
not trigger the workflow's publish job.

The published text, navigation, and images were restored from
[nmamidon/bummercitytwo on gh-pages](https://github.com/nmamidon/bummercitytwo/tree/7e5977fdc7a7205274ecaf7297705b9c251a2091)
using its JavaScript and CSS source maps and static media. Its CNAME lists
www.bummercityhistoricalsociety.com. Before publishing, compare with the
live site again and coordinate any hosting changes with the domain owner.
Merging this branch in FennMacon/Bummer-City does not update that other repository.

For GitHub Pages, use GitHub Actions as the source. With the lockfile committed
on master, run **Check site and optionally publish** on master and check
**Publish master to GitHub Pages**. Relative asset URLs support both the
domain root and a repository subpath. To roll back, revert the relevant
change on master and publish the previously verified version.
