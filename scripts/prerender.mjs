import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { createServer } from "vite";

// Reuse Vite's TSX loader to ship readable HTML without a server at runtime.
const vite = await createServer({
  appType: "custom",
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.tsx");
  const { default: PageHead } = await vite.ssrLoadModule("/src/components/PageHead.tsx");
  const { paths } = await vite.ssrLoadModule("/src/locale.ts");
  const html = await readFile("dist/index.html", "utf8");
  const head = "<!-- page-head -->";
  const mount = '<div id="root"></div>';
  if (!html.includes(mount) || !html.includes(head)) throw new Error("Portfolio template is incomplete");

  for (const [locale, path] of Object.entries(paths)) {
    const metadata = renderToStaticMarkup(createElement(PageHead, { locale }));
    const content = renderToString(createElement(App, { locale }));
    const page = html.replace('<html lang="en">', `<html lang="${locale}">`)
      .replace(head, () => metadata)
      .replace(mount, () => `<div id="root">${content}</div>`);
    await mkdir(`dist/${path}`, { recursive: true });
    await writeFile(`dist/${path}index.html`, page);
  }
} finally {
  await vite.close();
}
