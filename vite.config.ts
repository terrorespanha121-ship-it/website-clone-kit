// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { createReadStream, existsSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import type { Plugin, ViteDevServer, PreviewServer } from "vite";

const FUNNEL_SRC_FILES = new Set([
  "/src/chat.js",
  "/src/chat-data.js",
  "/src/chat.css",
  "/src/params.js",
  "/src/pixel.js",
  "/src/track.js",
  "/src/fonts.css",
]);

const MIME_BY_EXT: Record<string, string> = {
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".m3u8": "application/vnd.apple.mpegurl",
  ".ts": "video/mp2t",
};

function shouldServeFunnelAsset(pathname: string): boolean {
  if (FUNNEL_SRC_FILES.has(pathname)) return true;
  if (pathname.startsWith("/qi/v/") && (pathname.endsWith(".ts") || pathname.endsWith(".m3u8"))) {
    return true;
  }
  return false;
}

function attachFunnelStaticMiddleware(server: ViteDevServer | PreviewServer) {
  server.middlewares.use((req, res, next) => {
    const pathname = req.url?.split("?")[0] ?? "";
    if (!shouldServeFunnelAsset(pathname)) {
      next();
      return;
    }
    const publicRoot = join(process.cwd(), "public");
    const filePath = normalize(join(publicRoot, pathname));
    if (!filePath.startsWith(publicRoot) || !existsSync(filePath)) {
      next();
      return;
    }
    const stat = statSync(filePath);
    if (!stat.isFile()) {
      next();
      return;
    }
    res.statusCode = 200;
    res.setHeader("content-type", MIME_BY_EXT[extname(filePath)] ?? "application/octet-stream");
    res.setHeader("content-length", String(stat.size));
    res.setHeader("cache-control", "no-cache");
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    createReadStream(filePath).pipe(res);
  });
}

function serveFunnelPublicAssets(): Plugin {
  return {
    name: "serve-funnel-public-assets",
    configureServer(server) {
      attachFunnelStaticMiddleware(server);
    },
    configurePreviewServer(server) {
      attachFunnelStaticMiddleware(server);
    },
  };
}

export default defineConfig({
  plugins: [serveFunnelPublicAssets()],
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
