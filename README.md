# Leo Zhang

[Personal website](https://leo10250.github.io/Dev-Sphere/) built with React, TypeScript, and Vite.

## Local development

Use Node.js 22.12+ and npm. Run `npm ci` and `npm run dev`, then open the printed URL including `/Dev-Sphere/`.

## Updating the site

- Edit roles, projects, and contact links in `src/profile.ts`. Update the introduction in `src/components/HeroContainer.tsx` and the metadata in `index.html` when changing jobs.
- Replace `public/Wanquan-Zhang-Resume.pdf` to update the résumé at its existing URL.
- The two panoramas and project icons are in `src/assets/images/`. Each frame of `projects.png` is 26 × 26 pixels. The social preview is `public/leo-zhang.png`.

## Build and publish

`npm run build` checks TypeScript, bundles assets, and renders the page into `dist/index.html` for GitHub Pages. Use `npm run preview` to inspect the production build, including the rendered HTML and PDF link.

`npm run deploy` rebuilds and publishes `dist/` to the `gh-pages` branch. If changing hosts, update the Vite base, package homepage, and social image URL together.
