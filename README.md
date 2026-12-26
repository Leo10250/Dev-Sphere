# Leo Zhang

[Personal website](https://leo10250.github.io/Dev-Sphere/) built with React, TypeScript, and Vite.

## Local development

Use Node.js 22.12+ and npm. Run `npm ci` and `npm run dev`, then open the printed URL including `/Dev-Sphere/`.

## Updating the site

- Edit the work history, contact details, and project links in `src/profile.ts`. The introduction and project descriptions live in `src/components/Introduction.tsx` and `src/components/Projects.tsx`.
- When changing jobs, update the introduction and the metadata in `index.html` as well as the work history.
- Replace `public/Wanquan-Zhang-Resume.pdf` to update the résumé at its existing URL.
- The portrait and social preview use `public/leo.jpg`. The small illustration uses `bay-day.png` and `bay-night.png` in `src/assets/images/`.

## Build and publish

`npm run build` checks TypeScript, bundles assets, and renders the page into `dist/index.html` for GitHub Pages. Use `npm run preview` to inspect the production build, including the rendered HTML and PDF link.

`npm run deploy` rebuilds and publishes `dist/` to the `gh-pages` branch. If changing hosts, update the Vite base, package homepage, and social image URL together.
