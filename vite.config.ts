// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import type { Plugin } from "vite";

type NitroServerEntry = {
  fetch: (
    request: Request,
    env: Record<string, unknown>,
    ctx: {
      waitUntil: (promise: Promise<unknown>) => void;
      passThroughOnException: () => void;
      props: Record<string, unknown>;
    },
  ) => Promise<Response> | Response;
};

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

// @lovable.dev/vite-tanstack-config only loads nitro/vite during `vite build`, outputting to
// .output/. During `vite preview`, TanStack Start's fallback preview middleware looks for
// dist/server/server.js and fails with ERR_MODULE_NOT_FOUND. This plugin serves .output/ instead.
function nitroOutputPreviewPlugin(): Plugin {
  return {
    name: "local-nitro-preview",
    apply: (_config, env) => Boolean(env.isPreview),
    configurePreviewServer(server) {
      const publicDir = path.resolve(server.config.root, ".output/public");
      const serverEntryPath = path.resolve(server.config.root, ".output/server/index.mjs");
      let serverEntryPromise: Promise<NitroServerEntry> | undefined;

      const getServerEntry = () => {
        if (!serverEntryPromise) {
          serverEntryPromise = import(pathToFileURL(serverEntryPath).href).then(
            (mod: { default: NitroServerEntry }) => mod.default,
          );
        }
        return serverEntryPromise;
      };

      server.middlewares.use(async (req, res, next) => {
        if (!fs.existsSync(serverEntryPath)) {
          next();
          return;
        }

        try {
          const url = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`);
          let pathname: string;
          try {
            pathname = decodeURIComponent(url.pathname);
          } catch {
            res.statusCode = 400;
            res.end("Bad Request");
            return;
          }

          if (!pathname.includes("\0")) {
            const relativePath = pathname.replace(/^\/+/, "");
            const candidate = path.resolve(publicDir, relativePath);
            if (
              candidate.startsWith(publicDir + path.sep) &&
              fs.existsSync(candidate) &&
              fs.statSync(candidate).isFile()
            ) {
              const ext = path.extname(candidate).toLowerCase();
              const contentType = MIME_TYPES[ext] ?? "application/octet-stream";
              res.statusCode = 200;
              res.setHeader("content-type", contentType);
              fs.createReadStream(candidate).pipe(res);
              return;
            }
          }

          const method = req.method ?? "GET";
          const headers = new Headers();
          for (const [key, value] of Object.entries(req.headers)) {
            if (value === undefined) continue;
            if (Array.isArray(value)) {
              for (const item of value) headers.append(key, item);
            } else {
              headers.set(key, value);
            }
          }

          const init: RequestInit = { method, headers };
          if (method !== "GET" && method !== "HEAD") {
            const chunks: Buffer[] = [];
            for await (const chunk of req) {
              chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
            }
            if (chunks.length > 0) {
              init.body = new Uint8Array(Buffer.concat(chunks));
            }
          }

          const request = new Request(url.href, init);
          Object.defineProperty(request, "ip", {
            value: undefined,
            writable: true,
            configurable: true,
          });

          const entry = await getServerEntry();
          const response = await entry.fetch(
            request,
            {},
            {
              waitUntil() {},
              passThroughOnException() {},
              props: {},
            },
          );

          res.statusCode = response.status;
          const setCookies = response.headers.getSetCookie?.() ?? [];
          if (setCookies.length > 0) {
            res.setHeader("set-cookie", setCookies);
          }
          response.headers.forEach((value, key) => {
            if (key.toLowerCase() === "set-cookie") return;
            res.setHeader(key, value);
          });

          const body = Buffer.from(await response.arrayBuffer());
          res.end(body);
        } catch (error) {
          next(error);
        }
      });
    },
  };
}

function resolveSiteUrl(): string {
  const explicit = process.env["VITE_SITE_URL"]?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercelHost =
    process.env["VERCEL_PROJECT_PRODUCTION_URL"]?.trim() || process.env["VERCEL_URL"]?.trim();
  if (vercelHost) {
    const normalized = vercelHost.startsWith("http") ? vercelHost : `https://${vercelHost}`;
    return normalized.replace(/\/+$/, "");
  }
  return "";
}

export default defineConfig({
  plugins: [nitroOutputPreviewPlugin()],
  vite: {
    define: {
      "import.meta.env.VITE_SITE_URL": JSON.stringify(resolveSiteUrl()),
    },
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
