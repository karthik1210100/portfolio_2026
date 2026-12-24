import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";
import { agentReadable } from "./plugins/agentReadable";

// https://vite.dev/config/
// `base` is driven by VITE_BASE so the same build works both at the domain
// root (custom domain / local dev) and under a GitHub Pages project subpath
// (e.g. "/portfolio_2026/"). All asset URLs — including runtime ones built
// from import.meta.env.BASE_URL — then resolve correctly.
export default defineConfig(() => ({
  base: process.env.VITE_BASE ?? "/",
  plugins: [react(), tailwindcss(), agentReadable()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    target: "es2022",
    cssMinify: "lightningcss" as const,
    rolldownOptions: {
      output: {
        manualChunks: (id) =>
          /node_modules\/(react|react-dom|scheduler)\//.test(id) ? "vendor" : null,
      },
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    css: false,
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
  },
}));
