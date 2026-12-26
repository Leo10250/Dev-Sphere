# Leo Zhang

[Personal website](https://leo10250.github.io/Dev-Sphere/) built with React, TypeScript, and Vite.

## Local development

Use Node.js 22.12+ and npm. Run `npm ci` and `npm run dev`, then open the printed URL including `/Dev-Sphere/`.

## Languages

English is the default at `/Dev-Sphere/`. Simplified Chinese has a direct link at `/Dev-Sphere/zh-cn/`. The **中文** and **EN** links work without JavaScript. When local storage is available, the site remembers the visitor’s selection on future visits. Both pages link to the same English résumé.

## Updating the site

- Edit shared links, project names, captions, work history, and contact details in `src/profile.ts`. Use `localized(english, chinese)` for translated entries.
- Edit interface text, accessibility labels, and search and social descriptions in `src/locale.ts`. When changing jobs, update the employer in `src/components/Introduction.tsx` and both languages’ titles and descriptions.
- Export the current Word résumé to `public/Wanquan-Zhang-Resume.pdf`. Keep the editable document outside the published site.
- The portrait, favicon, and social preview use `public/leo.jpg`.
- Work and education logos live in `public/organizations/`. Set each filename in `src/profile.ts` and list sources in `public/credits.txt`.

## Project artwork

The gallery loads square artwork from `public/projects/`. Add new filenames to `src/profile.ts` and keep captions short enough for two columns on phones. The page supplies the rounded corners and shadow.

- `remilo.svg` uses the [Clear Ring master](https://github.com/Leo10250/Remilo/blob/main/assets/brand/classic/masters/clear-ring.svg) with the launcher's `18 18 72 72` viewBox.
- `jar-garden.webp` uses the [Leaf Cap plant](https://github.com/Leo10250/Jar-Garden/blob/main/assets/plants/leaf_cap.png), resized to 256 × 256 with Lanczos and encoded as lossless WebP. The `plant` style supplies the green background.
- `zonesight.svg` uses the [ZoneSight mark](https://github.com/Leo10250/ZoneSight-UI/blob/9900f126bbca716bd3b38e4ee34b32222bc3f70a/public/mark.svg). The `zonesight` style adds a subtle border in dark mode.
- `calm-leo.jpg` is the Discord artwork from the original portfolio.
- The translation skill and HuffComp SVGs are editable originals for this portfolio.

## Build and publish

`npm run build` checks TypeScript, bundles assets, and renders both `dist/index.html` and `dist/zh-cn/index.html` for GitHub Pages. Use `npm run preview` to inspect the production build, including the rendered HTML and PDF link.

Every push to `main`, including a merged pull request, runs [Deploy portfolio to GitHub Pages](https://github.com/Leo10250/Dev-Sphere/actions/workflows/deploy.yml). GitHub Actions installs dependencies from the lockfile, builds the site, and publishes only `dist/`. The Pages source in **Settings → Pages** is **GitHub Actions**.

To republish without a code change, open the workflow, choose **Run workflow**, and select `main`. If changing hosts, update the Vite base and the package homepage together. The canonical links and social preview use that homepage.
