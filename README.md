
# GowriGanesha Website

This is the website for [gowriganeshaclayandmudart.in](https://gowriganeshaclayandmudart.in/). The original design is available at [GowriGanesha on Figma](https://www.figma.com/design/T4kC9jo5tXQcOBVntKZ4Py/Gowriganesha-Website-Design).

## Local development

Run `npm ci` to install dependencies, then `npm run dev` to start the development server.

Run `npm run build` to create a production build in `dist/`.

## Deployment

Merging a pull request into `main` updates the `main` branch and automatically runs the GitHub Actions workflow in `.github/workflows/deploy.yml`. It builds the site and publishes `dist/` to the `gh-pages` branch, which GitHub Pages serves at `gowriganeshaclayandmudart.in`.

The custom-domain `CNAME` file is stored in `public/CNAME` and included in each production build. A manual deployment is also available with `npm run deploy`.
