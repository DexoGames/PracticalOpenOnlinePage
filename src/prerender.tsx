import { readFileSync, writeFileSync } from "node:fs";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { App } from "./App";

const index = new URL("../dist/index.html", import.meta.url);
const template = readFileSync(index, "utf8");
const root = '<div id="root"></div>';

if (!template.includes(root)) {
  throw new Error("Could not find the homepage root in the built HTML.");
}

const homepage = renderToString(
  <StaticRouter location="/">
    <App />
  </StaticRouter>,
);

writeFileSync(index, template.replace(root, () => `<div id="root">${homepage}</div>`));
