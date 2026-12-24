// @ts-check
import { defineConfig } from "astro/config";

import sitemap from "@astrojs/sitemap";
import compress from "@playform/compress";
import UnoCSS from "unocss/astro";
import react from "@astrojs/react";
import { readFile } from "node:fs/promises";

export default defineConfig({
  site: "https://serhiiyahdzhyiev.github.io",
  base: "/",
  outDir: "dist",
  integrations: [
    react(),
    sitemap({
      changefreq: "weekly",
      priority: 0.7,
      lastmod: new Date(),
      async serialize(item) {
        const pathname = new URL(item.url).pathname;
        if (!pathname.startsWith("/blog/")) return item;

        const file = new URL(
          `.${pathname.replace(/\/?$/, "/")}index.html`,
          new URL("./dist/", import.meta.url)
        );
        const html = await readFile(file, "utf8");
        const metaTags = html.match(/<meta\s[^>]*>/gi) ?? [];
        for (const tag of metaTags) {
          const name = tag.match(
            /\bname\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i
          );
          if (
            (name?.[1] ?? name?.[2] ?? name?.[3])?.toLowerCase() !== "robots"
          )
            continue;
          const content = tag.match(
            /\bcontent\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i
          );
          if (
            (content?.[1] ?? content?.[2] ?? content?.[3] ?? "")
              .split(/[\s,]+/)
              .some((value) => value.toLowerCase() === "noindex")
          )
            return undefined;
        }
        return item;
      },
    }),
    UnoCSS(),
    compress({
      CSS: true,
      HTML: true,
      JavaScript: true,
      SVG: true,
      Image: false,
    }),
  ],
  vite: {
    build: {
      target: "es2020",
      cssMinify: true,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes("node_modules/react")) return "react-vendor";
          },
        },
      },
    },
  },
});
