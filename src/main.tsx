import React from "react";
import { createPortal } from "react-dom";
import ReactDOM from "react-dom/client";
import App from "./App";
import PageHead from "./components/PageHead";
import { paths } from "./locale";
import "./index.css";

const root = document.getElementById("root")!;
const locale = location.pathname.startsWith(import.meta.env.BASE_URL + paths["zh-CN"]) ? "zh-CN" : "en";
document.documentElement.lang = locale;

const app = (
  <React.StrictMode>
    {import.meta.env.DEV && createPortal(<PageHead locale={locale} />, document.head)}
    <App locale={locale} />
  </React.StrictMode>
);

if (root.hasChildNodes()) {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}
