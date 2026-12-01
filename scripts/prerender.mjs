import { readFile, writeFile } from "node:fs/promises";
import { build } from "vite";

await build({
  build: {
    ssr: "src/entry-server.tsx",
    outDir: "dist-ssr",
    copyPublicDir: false,
  },
});

const { render } = await import("../dist-ssr/entry-server.js");
const indexFile = new URL("../dist/index.html", import.meta.url);
const marker = "<!--app-html-->";
const template = await readFile(indexFile, "utf8");

if (!template.includes(marker)) {
  throw new Error("Missing app markup placeholder in the built homepage.");
}

await writeFile(indexFile, template.replace(marker, () => render()));
