import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { contactNode } from "./server/contact-node";
import { readContactEnvironment } from "./server/contact";
import { injectIntroTiming } from "./server/intro-html";

function contactApi(mode: string): Plugin {
  const env = readContactEnvironment({ ...loadEnv(mode, process.cwd(), ""), ...process.env });
  const middleware = (server: { middlewares: { use: (fn: (req: import("node:http").IncomingMessage, res: import("node:http").ServerResponse, next: () => void) => void) => void } }) => {
    server.middlewares.use((req, res, next) => {
      if (req.url?.split("?")[0] === "/api/contact") void contactNode(req, res, env);
      else next();
    });
  };
  return {
    name: "portfolio-contact-api",
    configureServer: middleware,
    configurePreviewServer(server) {
      middleware(server);
      server.middlewares.use((req, _res, next) => {
        const [pathname, query] = (req.url || "").split("?");
        if (pathname === "/services" || pathname === "/contact") req.url = `${pathname}/index.html${query ? `?${query}` : ""}`;
        next();
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8469,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), { name: "portfolio-intro-timing", transformIndexHtml: (html: string) => injectIntroTiming(html) }, contactApi(mode), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom"],
          helmet: ["react-helmet-async"],
        },
      },
    },
    // Minify and remove console logs in production
    minify: "esbuild",
    sourcemap: false,
  },
}));
