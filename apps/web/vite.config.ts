import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, symlinkSync } from "node:fs";
import { resolve } from "node:path";
import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { fumadocsMdx } from "fumadocs-mdx/vite";
import { defineConfig, type Plugin } from "vite";

/**
 * embedAssets copies what the native apps' web views load (KaTeX's stylesheet
 * and fonts, and MathLive) into public/embed, so that the Worker serves them.
 */
function embedAssets(): Plugin {
  return {
    name: "embed-assets",
    buildStart() {
      mkdirSync("public/embed", { recursive: true });
      cpSync("node_modules/katex/dist/katex.min.css", "public/embed/katex.min.css");
      cpSync("node_modules/katex/dist/fonts", "public/embed/fonts", { recursive: true });
      cpSync("node_modules/mathlive/mathlive.min.js", "public/embed/mathlive.min.js");
    },
    // public/_headers does this in production: a sandboxed web view has no origin, and fonts need CORS.
    configureServer(server) {
      server.middlewares.use("/embed", (_req, res, next) => {
        res.setHeader("Access-Control-Allow-Origin", "*");
        next();
      });
    },
  };
}

/**
 * illustrationAssets copies the web files of each subject's illustrations, content/<subject>/illustrations/*.webp,
 * into public/illustrations/<subject>, so that the Worker serves them to the web pages and the native apps.
 */
function illustrationAssets(): Plugin {
  return {
    name: "illustration-assets",
    buildStart() {
      rmSync("public/illustrations", { recursive: true, force: true });
      for (const subject of readdirSync("../../content")) {
        const folder = `../../content/${subject}/illustrations`;
        if (!existsSync(folder)) continue;
        mkdirSync(`public/illustrations/${subject}`, { recursive: true });
        for (const file of readdirSync(folder).filter((f) => f.endsWith(".webp")))
          cpSync(`${folder}/${file}`, `public/illustrations/${subject}/${file}`);
      }
    },
  };
}

/** AUDIO_ORIGIN is the site whose recordings development falls back to: the live one unless AUDIO_ORIGIN names another. */
const AUDIO_ORIGIN = process.env.AUDIO_ORIGIN ?? "https://greatacademy.dev";

/** passedOn are the headers of a request for a recording passed on to the live site. */
const passedOn = ["range", "if-none-match", "if-modified-since"];
/** passedBack are the headers of the live site's answer passed back to the browser or app. */
const passedBack = ["content-type", "content-length", "content-range", "accept-ranges", "etag", "last-modified", "cache-control"];

/**
 * audioFiles links public/audio/<subject> to the recordings made on this machine, content/<subject>/audio/files, so
 * that Vite serves them in development; a build leaves them out, since the Worker serves them from R2. A recording
 * this machine lacks, made elsewhere and uploaded, is fetched from the live site and passed on, ranges included, so
 * that a page or a phone on the dev server plays every recording the live site has.
 */
function audioFiles(): Plugin {
  let serving = false;
  return {
    name: "audio-files",
    configResolved(config) {
      serving = config.command === "serve";
    },
    configureServer(server) {
      server.middlewares.use("/audio", async (req, res, next) => {
        const path = decodeURIComponent((req.url ?? "").split("?")[0] ?? "");
        const [subject, file, ...rest] = path.split("/").filter(Boolean);
        if (!subject || !file || rest.length > 0 || file.includes("..") || subject.includes("..")) return next();
        if (existsSync(`../../content/${subject}/audio/files/${file}`)) return next();
        try {
          const headers = new Headers();
          for (const name of passedOn) {
            const value = req.headers[name];
            if (typeof value === "string") headers.set(name, value);
          }
          const upstream = await fetch(`${AUDIO_ORIGIN}/audio/${subject}/${file}`, { headers });
          res.statusCode = upstream.status;
          for (const name of passedBack) {
            const value = upstream.headers.get(name);
            if (value) res.setHeader(name, value);
          }
          if (req.method === "HEAD" || !upstream.body) return res.end();
          res.end(Buffer.from(await upstream.arrayBuffer()));
        } catch (e) {
          next(e);
        }
      });
    },
    buildStart() {
      rmSync("public/audio", { recursive: true, force: true });
      if (!serving) return;
      for (const subject of readdirSync("../../content")) {
        const folder = `../../content/${subject}/audio/files`;
        if (!existsSync(folder)) continue;
        mkdirSync("public/audio", { recursive: true });
        symlinkSync(resolve(folder), `public/audio/${subject}`, "dir");
      }
    },
  };
}

export default defineConfig({
  // DEV_HOST=0.0.0.0 lets a phone on the same network reach the dev server. /api goes to the API server of
  // `pnpm nx run server:dev` (API_URL), as the Worker forwards it to the API server in production (src/server.ts).
  server: {
    port: 4700,
    strictPort: true,
    host: process.env.DEV_HOST,
    proxy: { "/api": { target: process.env.API_URL ?? "http://localhost:4701", xfwd: true } },
  },
  // fumadocsMdx compiles the documentation and the blog, content/docs and content/blog (src/lib/docs.ts).
  plugins: [
    fumadocsMdx(),
    embedAssets(),
    illustrationAssets(),
    audioFiles(),
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    tailwindcss(),
    tanstackStart(),
    react(),
  ],
});
