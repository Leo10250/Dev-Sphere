import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

// Reuse Vite's TSX loader to ship readable HTML without a server at runtime.
const vite = await createServer({
  appType: "custom",
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.tsx");
  const html = await readFile("dist/index.html", "utf8");
  const mount = '<div id="root"></div>';
  if (!html.includes(mount)) throw new Error("Portfolio mount point missing");
  const content = renderToString(createElement(App));
  await writeFile("dist/index.html", html.replace(mount, () => `<div id="root">${content}</div>`));
} finally {
  await vite.close();
}
