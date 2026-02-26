import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";

const SITE_URL = "https://app-one-virid-42.vercel.app";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  ssgOptions: {
    dirStyle: "nested",
    onFinished() {
      const distDir = path.resolve(__dirname, "dist");
      const routes: string[] = [];

      // Walk dist directory for index.html files to discover all routes
      function walk(dir: string, prefix: string) {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          if (entry.isDirectory() && entry.name !== "assets") {
            walk(path.join(dir, entry.name), `${prefix}${entry.name}/`);
          }
          if (entry.name === "index.html") {
            routes.push(prefix || "/");
          }
        }
      }
      walk(distDir, "/");

      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(r => `  <url><loc>${SITE_URL}${r === "/" ? "" : r.replace(/\/$/, "")}</loc></url>`).join("\n")}
</urlset>`;

      fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap);
      console.log(`\nSitemap generated with ${routes.length} routes.`);
    },
  },
}));
