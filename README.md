# Leo Zhang

[Personal website](https://leo10250.github.io/Dev-Sphere/) built with React, TypeScript, and Vite.

## Local development

Use Node.js 22.12+ and npm. Run `npm ci` and `npm run dev`, then open the printed URL including `/Dev-Sphere/`.

## Updating the site

- Edit the project names, captions, repository links, work history, and contact details in `src/profile.ts`.
- When changing jobs, update the role in `src/components/Introduction.tsx` and the metadata in `index.html`.
- Export the current Word résumé to `public/Wanquan-Zhang-Resume.pdf`. Keep the editable document outside the published site.
- The portrait, favicon, and social preview use `public/leo.jpg`.
- Work and education logos live in `public/organizations/`. Set each filename in `src/profile.ts` and list sources in `public/credits.txt`.

## Project artwork

The gallery loads square artwork from `public/projects/`. Add new filenames to `src/profile.ts` and keep captions short enough for two columns on phones. The page supplies the rounded corners and shadow.

- `remilo.svg` uses the [Clear Ring master](https://github.com/Leo10250/Remilo/blob/main/assets/brand/classic/masters/clear-ring.svg) with the launcher's `18 18 72 72` viewBox.
- `jar-garden.webp` uses the [Leaf Cap plant](https://github.com/Leo10250/Jar-Garden/blob/main/assets/plants/leaf_cap.png), resized to 256 × 256 with Lanczos and encoded as lossless WebP. The `plant` style supplies the green background.
- `calm-leo.jpg` is the Discord artwork from the original portfolio.
- The ZoneSight, translation skill, and HuffComp SVGs are editable originals for this portfolio.

## Build and publish

`npm run build` checks TypeScript, bundles assets, and renders the page into `dist/index.html` for GitHub Pages. Use `npm run preview` to inspect the production build, including the rendered HTML and PDF link.

Every push to `main`, including a merged pull request, runs [Deploy portfolio to GitHub Pages](https://github.com/Leo10250/Dev-Sphere/actions/workflows/deploy.yml). GitHub Actions installs dependencies from the lockfile, builds the site, and publishes only `dist/`. The Pages source in **Settings → Pages** is **GitHub Actions**.

To republish without a code change, open the workflow, choose **Run workflow**, and select `main`. If changing hosts, update the Vite base, package homepage, and social image URL together.
