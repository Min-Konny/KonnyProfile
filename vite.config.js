import { readdir, rm, lstat } from "node:fs/promises";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteStaticCopy } from "vite-plugin-static-copy";

const root = resolve(dirname(fileURLToPath(import.meta.url)));

const STATIC_BLOCK = /<!-- KONNY_STATIC_BEGIN[\s\S]*?<!-- KONNY_STATIC_END -->\s*/;
const FALLBACK_HINT =
  /<script>\s*\(function \(\) \{[\s\S]*?static-fallback-hint[\s\S]*?\}\)\(\);\s*<\/script>\s*/;

function loadSiteConfig() {
  return JSON.parse(readFileSync(resolve(root, "site.config.json"), "utf8"));
}

function absUrl(base, path) {
  if (!path) return path;
  if (path.startsWith("http")) {
    return path.replace(/([^:])\/+/g, "$1/");
  }
  const root = base.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${root}${p}`.replace(/([^:])\/+/g, "$1/");
}

function injectSiteMeta(html, { absImages = false, ogPathOverride = null } = {}) {
  const site = loadSiteConfig();
  const base = site.url.replace(/\/$/, "");
  let out = html;

  out = out.replace(
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${site.description}" />`,
  );
  out = out.replace(
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${site.title}" />`,
  );
  out = out.replace(
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${site.description}" />`,
  );
  out = out.replace(
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${site.title}" />`,
  );
  out = out.replace(
    /<meta name="twitter:description" content="[^"]*" \/>/,
    `<meta name="twitter:description" content="${site.description}" />`,
  );
  out = out.replace(/<title>[^<]*<\/title>/, `<title>${site.title}</title>`);
  if (absImages) {
    const hashed = ogPathOverride || html.match(/\/assets\/og-image-[A-Za-z0-9_-]+\.jpg/)?.[0];
    const ogPath = hashed || site.ogImage || "/assets/og-image.jpg";
    const ogAbs = absUrl(base, ogPath);
    out = out.replace(/__KONNY_OG_IMAGE__/g, ogAbs);
    out = out.replace(/__KONNY_SITE_URL__/g, base);
    out = out.replace(
      /<meta property="og:image" content="[^"]*" \/>/,
      `<meta property="og:image" content="${ogAbs}" />`,
    );
    out = out.replace(
      /<meta name="twitter:image" content="[^"]*" \/>/,
      `<meta name="twitter:image" content="${ogAbs}" />`,
    );
  } else {
    const ogImage = absUrl(base, site.ogImage || "/assets/og-image.jpg");
    out = out.replace(/__KONNY_OG_IMAGE__/g, ogImage);
    out = out.replace(/__KONNY_SITE_URL__/g, base);
    out = out.replace(
      /<meta property="og:image" content="[^"]*" \/>/,
      `<meta property="og:image" content="${ogImage}" />`,
    );
    out = out.replace(
      /<meta name="twitter:image" content="[^"]*" \/>/,
      `<meta name="twitter:image" content="${ogImage}" />`,
    );
  }

  out = out.replace(
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${base}/" />`,
  );

  if (!out.includes('rel="canonical"')) {
    out = out.replace("</head>", `<link rel="canonical" href="${base}/" />\n</head>`);
  }

  return out;
}

function konnyHtmlPrePlugin() {
  return {
    name: "konny-html-pre",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        let out = html.replace(STATIC_BLOCK, "").replace(FALLBACK_HINT, "");
        if (!out.includes("/src/main.jsx")) {
          out = out.replace("</body>", '<script type="module" src="/src/main.jsx"></script>\n</body>');
        }
        return out;
      },
    },
  };
}

function konnyHtmlPostPlugin() {
  return {
    name: "konny-html-post",
    transformIndexHtml: {
      order: "post",
      handler(html) {
        return injectSiteMeta(html, { absImages: false });
      },
    },
    generateBundle(_, bundle) {
      const htmlAsset = bundle["index.html"];
      if (!htmlAsset || htmlAsset.type !== "asset") return;
      const ogKey = Object.keys(bundle).find((k) => /^assets\/og-image.*\.jpg$/.test(k));
      htmlAsset.source = injectSiteMeta(htmlAsset.source.toString(), {
        absImages: true,
        ogPathOverride: ogKey ? `/${ogKey}` : null,
      });
    },
  };
}

export default defineConfig(({ command }) => {
  let cleanDist = false;
  return {
    plugins: [
      react(),
      // The synchronous directory cleanup crashes Node 24 on this Windows/OneDrive path.
      // Only clear Vite's own output, using asynchronous filesystem operations.
      {
        name: "windows-dist-cleanup",
        apply: "build",
        configResolved(config) {
          if (
            process.platform === "win32" &&
            config.build.emptyOutDir &&
            resolve(config.root, config.build.outDir) === resolve(root, "dist")
          ) {
            cleanDist = true;
            config.build.emptyOutDir = false;
          }
        },
        async buildStart() {
          if (!cleanDist) return;
          const dist = resolve(root, "dist");
          const stat = await lstat(dist).catch((e) => {
            if (e.code !== "ENOENT") throw e;
          });
          if (!stat) return;
          if (!stat.isDirectory() || stat.isSymbolicLink()) throw Error("Unexpected dist path");
          for (const name of await readdir(dist)) {
            if (name !== ".git")
              await rm(resolve(dist, name), { recursive: true, force: true, maxRetries: 3 });
          }
        },
      },
      konnyHtmlPrePlugin(),
      konnyHtmlPostPlugin(),
      command === "build" &&
        viteStaticCopy({
          targets: [
            // 中身だけコピーする（`assets` フォルダごとだと dist/assets/assets/ になる）
            { src: "assets/*", dest: "assets" },
            { src: "gallery-manifest.json", dest: "." },
            { src: "site.config.json", dest: "." },
            { src: "写真/_thumbs/**/*", dest: "写真/_thumbs" },
            { src: "写真/_web/**/*", dest: "写真/_web" },
          ],
        }),
    ],
    build: {
      outDir: "dist",
      emptyOutDir: true,
      rollupOptions: {
        output: {
          // Keep the renderer cacheable independently of changes to the scenes.
          manualChunks(id) {
            if (id.includes("/node_modules/three/")) return "three";
          },
        },
      },
    },
    server: {
      port: 5173,
      strictPort: false,
    },
  };
});
