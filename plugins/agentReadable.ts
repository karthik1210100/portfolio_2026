import type { Plugin } from "vite";
import { resume } from "../src/data/resume";
import { buildJsonLd, buildJsonResume, buildLlmsTxt, buildStaticFallback } from "../src/lib/agentFiles";

/**
 * Makes the portfolio readable without running its JavaScript:
 *  - emits llms.txt and resume.json (JSON Resume) next to index.html,
 *  - injects schema.org JSON-LD, a canonical link, og:url and og:image into <head>,
 *  - puts a plain-HTML copy of the key facts inside #root, which React
 *    replaces on mount. Crawlers and AI agents that don't run JS read it.
 * Everything is derived from src/data/resume.ts, so it cannot drift.
 */
export function agentReadable(): Plugin {
  const site = resume.profile.siteUrl;
  const files = {
    "llms.txt": { type: "text/plain; charset=utf-8", body: () => buildLlmsTxt(resume, site) },
    "resume.json": { type: "application/json; charset=utf-8", body: () => JSON.stringify(buildJsonResume(resume, site), null, 2) + "\n" },
  } as const;
  let base = "/";

  return {
    name: "agent-readable",
    configResolved(config) {
      base = config.base;
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = (req.url ?? "").split("?")[0] ?? "";
        const name = path.startsWith(base) ? path.slice(base.length) : "";
        const file = files[name as keyof typeof files];
        if (!file) return next();
        res.setHeader("Content-Type", file.type);
        res.end(file.body());
      });
    },
    generateBundle() {
      for (const [fileName, file] of Object.entries(files)) {
        this.emitFile({ type: "asset", fileName, source: file.body() });
      }
    },
    transformIndexHtml(html) {
      const jsonLd = JSON.stringify(buildJsonLd(resume, site)).replace(/</g, "\\u003c");
      return {
        html: html.replace('<div id="root"></div>', `<div id="root">${buildStaticFallback(resume)}</div>`),
        tags: [
          { tag: "link", attrs: { rel: "canonical", href: site }, injectTo: "head" },
          { tag: "meta", attrs: { property: "og:url", content: site }, injectTo: "head" },
          { tag: "meta", attrs: { property: "og:image", content: `${site}og-image.png` }, injectTo: "head" },
          { tag: "meta", attrs: { property: "og:image:width", content: "1200" }, injectTo: "head" },
          { tag: "meta", attrs: { property: "og:image:height", content: "630" }, injectTo: "head" },
          { tag: "meta", attrs: { property: "og:image:alt", content: `${resume.profile.name}, ${resume.profile.title}` }, injectTo: "head" },
          { tag: "link", attrs: { rel: "alternate", type: "text/plain", title: "llms.txt", href: `${base}llms.txt` }, injectTo: "head" },
          { tag: "script", attrs: { type: "application/ld+json" }, children: jsonLd, injectTo: "head" },
        ],
      };
    },
  };
}
