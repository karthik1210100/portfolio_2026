import type { Resume } from "../types/resume";
import { whatsappHref } from "./whatsapp";

/**
 * Machine-readable views of the same résumé data, emitted at build time by the
 * agent-readable Vite plugin: llms.txt for AI agents and MCP fetch tools,
 * resume.json (JSON Resume), schema.org JSON-LD, and a no-JavaScript fallback.
 */

const github = (r: Resume) => r.profile.socials.find((s) => s.icon === "github")?.href;
const linkedin = (r: Resume) => r.profile.socials.find((s) => s.icon === "linkedin")?.href;

function place(location: string) {
  const [city = "", region = "", country = ""] = location.split(",").map((s) => s.trim());
  return { city, region, country };
}

export function buildLlmsTxt(r: Resume, site: string): string {
  const { profile } = r;
  const out: string[] = [
    `# ${profile.name}`,
    "",
    `> ${profile.title}. ${profile.tagline}`,
    "",
    profile.summary,
    "",
    "## Links",
    `- [Portfolio](${site})`,
    `- [Résumé (PDF)](${site}${profile.resumeFileName})`,
    `- [Full résumé, two pages (PDF)](${site}${profile.resumeFullFileName})`,
    `- [resume.json (JSON Resume)](${site}resume.json)`,
    ...(github(r) ? [`- [GitHub](${github(r)})`] : []),
    ...(linkedin(r) ? [`- [LinkedIn](${linkedin(r)})`] : []),
    "",
    "## Experience",
    ...r.experience.map((e) => `- **${e.role}**, ${e.organization} (${e.start} – ${e.end})${e.summary ? `: ${e.summary}` : ""}`),
    "",
    "## Projects",
    ...r.projects.filter((p) => (p.kind ?? "product") === "product").map((p) => `- **${p.name}**: ${p.description}${p.links?.[0] ? ` (${p.links[0].href})` : ""}`),
    "",
    "## AI engineering builds (personal, measured)",
    ...r.projects.filter((p) => p.kind === "lab").map((p) => `- **${p.name}**: ${p.description} Result: ${p.result} (${p.links?.map((l) => l.href).join(", ")})`),
    "",
    "## Open-source agent skills",
    ...r.projects.filter((p) => p.kind === "oss").map((p) => `- [${p.name}](${p.links?.[0]?.href ?? site}): ${p.description}${p.install ? ` Install: \`${p.install}\`` : ""}`),
    "",
    "## Skills",
    ...r.skills.map((g) => `- ${g.category}: ${g.items.join(", ")}`),
    "",
    "## AI toolkit",
    ...r.toolkit.map((t) => `- ${t.name} (${t.kind}): ${t.description}`),
    "",
    "## Contact",
    `- Status: ${profile.availability}`,
    `- Email: ${profile.email}`,
    `- WhatsApp: ${whatsappHref(profile.phone)}`,
    `- Location: ${profile.location} (${profile.timezone})`,
    "",
  ];
  return out.join("\n");
}

export function buildJsonResume(r: Resume, site: string): object {
  const { profile } = r;
  const where = place(profile.location);
  return {
    $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    basics: {
      name: profile.name,
      label: profile.title,
      email: profile.email,
      phone: profile.phone,
      url: site,
      summary: profile.summary,
      location: { city: where.city, region: where.region, countryCode: where.country === "India" ? "IN" : undefined },
      profiles: profile.socials
        .filter((s) => s.icon === "github" || s.icon === "linkedin")
        .map((s) => ({ network: s.label, username: s.handle, url: s.href })),
    },
    work: r.experience.map((e) => ({
      name: e.organization,
      position: e.role,
      startDate: e.start,
      endDate: e.end,
      summary: e.summary,
      highlights: e.achievements,
    })),
    projects: r.projects.map((p) => ({ name: p.name, description: p.description, keywords: p.tech, url: p.links?.[0]?.href })),
    skills: r.skills.map((g) => ({ name: g.category, keywords: g.items })),
    education: r.education.map((e) => ({ institution: e.institution, area: e.degree, endDate: e.year })),
    certificates: r.certifications.map((c) => ({ name: c.title, issuer: c.issuer, date: c.year, url: c.href })),
    meta: { canonical: `${site}resume.json` },
  };
}

export function buildJsonLd(r: Resume, site: string): object {
  const { profile } = r;
  const where = place(profile.location);
  const current = r.experience[0];
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    description: profile.tagline,
    url: site,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: where.city, addressRegion: where.region, addressCountry: where.country },
    ...(current ? { worksFor: { "@type": "Organization", name: current.organization } } : {}),
    sameAs: [github(r), linkedin(r)].filter(Boolean),
    knowsAbout: r.skills.slice(0, 3).flatMap((g) => g.items.slice(0, 5)),
  };
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Plain HTML shown before the app loads, and to crawlers and agents that do not run JavaScript. */
export function buildStaticFallback(r: Resume): string {
  const { profile } = r;
  return [
    `<main data-static-fallback style="max-width:44rem;margin:4rem auto;padding:0 1.25rem;font-family:system-ui,sans-serif;line-height:1.6">`,
    `<h1>${esc(profile.name)}</h1>`,
    `<p><strong>${esc(profile.title)}</strong>. ${esc(profile.tagline)}</p>`,
    `<p>${esc(profile.availability)} · ${esc(profile.location)}</p>`,
    `<h2>Experience</h2><ul>${r.experience.map((e) => `<li>${esc(e.role)}, ${esc(e.organization)} (${esc(e.start)} – ${esc(e.end)})</li>`).join("")}</ul>`,
    `<h2>Projects</h2><ul>${r.projects.map((p) => `<li>${esc(p.name)}: ${esc(p.description)}</li>`).join("")}</ul>`,
    `<p><a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a> · <a href="llms.txt">llms.txt</a> · <a href="resume.json">resume.json</a></p>`,
    `</main>`,
  ].join("");
}
