import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { resume } from "@/data/resume";
import { whatsappHref } from "@/lib/whatsapp";
import { NAV_ITEMS } from "@/config/navigation";

/**
 * The content model is the product's single source of truth, so we guard its
 * integrity with tests rather than trusting manual review. These catch the
 * realistic failure modes of editing a data file: an empty field, a broken
 * link, a duplicate, or a section that silently became empty.
 */
describe("resume data contract", () => {
  const { profile } = resume;

  it("has a complete profile", () => {
    expect(profile.name).toBeTruthy();
    expect(profile.title).toBeTruthy();
    expect(profile.summary.length).toBeGreaterThan(80);
    expect(profile.highlights.length).toBeGreaterThanOrEqual(1);
  });

  it("exposes a valid, non-empty email", () => {
    expect(profile.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it("points at a downloadable résumé PDF", () => {
    expect(profile.resumeFileName).toMatch(/\.pdf$/);
    // Filename only — no leading slash — so BASE_URL can be prepended cleanly.
    expect(profile.resumeFileName).not.toContain("/");
  });

  it("ships both résumé PDFs, one page and full, in public/", () => {
    expect(profile.resumeFullFileName).toMatch(/\.pdf$/);
    expect(profile.resumeFullFileName).not.toBe(profile.resumeFileName);
    for (const file of [profile.resumeFileName, profile.resumeFullFileName]) {
      expect(existsSync(`public/${file}`), file).toBe(true);
    }
  });

  it("has social links that are well-formed and unique", () => {
    expect(profile.socials.length).toBeGreaterThanOrEqual(2);
    const hrefs = profile.socials.map((s) => s.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
    for (const social of profile.socials) {
      expect(social.handle).toBeTruthy();
      expect(social.href).toMatch(/^(https?:|mailto:|tel:)/);
    }
  });

  it("populates every content section", () => {
    expect(resume.principles.length).toBeGreaterThanOrEqual(3);
    expect(resume.skills.length).toBeGreaterThanOrEqual(3);
    expect(resume.experience.length).toBeGreaterThanOrEqual(1);
    expect(resume.projects.length).toBeGreaterThanOrEqual(1);
    expect(resume.education.length).toBeGreaterThanOrEqual(1);
    expect(resume.certifications.length).toBeGreaterThanOrEqual(1);
  });

  it("has no empty skill groups or duplicate skills within a group", () => {
    for (const group of resume.skills) {
      expect(group.category).toBeTruthy();
      expect(group.items.length).toBeGreaterThan(0);
      expect(new Set(group.items).size).toBe(group.items.length);
    }
  });

  it("gives every experience entry a role, org and at least one achievement", () => {
    for (const job of resume.experience) {
      expect(job.role).toBeTruthy();
      expect(job.organization).toBeTruthy();
      expect(job.achievements.length).toBeGreaterThan(0);
      expect(job.achievements.every((a) => a.trim().length > 0)).toBe(true);
    }
  });

  it("gives every project a description, tech list and valid links", () => {
    for (const project of resume.projects) {
      expect(project.name).toBeTruthy();
      expect(project.description.length).toBeGreaterThan(20);
      expect(project.tech.length).toBeGreaterThan(0);
      for (const link of project.links ?? []) {
        expect(link.href).toMatch(/^https?:\/\//);
        expect(link.label).toBeTruthy();
      }
    }
  });

  it("marks exactly one flagship project", () => {
    const featured = resume.projects.filter((p) => p.featured);
    expect(featured.length).toBe(1);
  });
});

describe("navigation config", () => {
  it("has unique section ids", () => {
    const ids = NAV_ITEMS.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("gives every nav item a label", () => {
    expect(NAV_ITEMS.every((item) => item.label.length > 0)).toBe(true);
  });
});

describe("modern additions to the content model", () => {
  it("has a WhatsApp social derived from the public phone number", () => {
    const wa = resume.profile.socials.find((s) => s.icon === "whatsapp");
    expect(wa).toBeDefined();
    expect(wa!.href.startsWith(whatsappHref(resume.profile.phone))).toBe(true);
  });

  it("names a real IANA time zone for the live clock", () => {
    expect(() => new Intl.DateTimeFormat("en", { timeZone: resume.profile.timezone })).not.toThrow();
  });

  it("lists the open-source agent skills with a GitHub link and a real install command", () => {
    const oss = resume.projects.filter((p) => p.kind === "oss");
    expect(oss.map((p) => p.name)).toEqual(
      expect.arrayContaining(["ship-loop", "web-app-engineering", "diagram-conformance-gates"]),
    );
    for (const p of oss) {
      expect(p.links?.[0]?.href).toBe(`https://github.com/karthik1210100/${p.name}`);
      expect(p.install).toMatch(/^(npx skills add|\/plugin install) /);
    }
  });

  it("lists the measured AI builds, each with its live demo and its repository", () => {
    const lab = resume.projects.filter((p) => p.kind === "lab");
    expect(lab.map((p) => p.repo)).toEqual([
      "resume-injection-guard",
      "claims-desk-agents",
      "support-answer-cache",
      "receipt-extraction-lora",
      "field-manual-rag",
    ]);
    for (const p of lab) {
      expect(p.links?.map((l) => l.href)).toEqual([
        `https://karthik1210100.github.io/${p.repo}/`,
        `https://github.com/karthik1210100/${p.repo}`,
      ]);
      expect(p.result).toBeTruthy();
    }
  });

  it("has an AI toolkit and assistant suggestions to show", () => {
    expect(resume.toolkit.length).toBeGreaterThan(0);
    expect(resume.toolkit.some((t) => t.kind === "mcp")).toBe(true);
    expect(resume.assistant.suggestions.length).toBeGreaterThanOrEqual(3);
  });

  it("publishes the site URL the agent-readable files point at", () => {
    expect(resume.profile.siteUrl).toMatch(/^https:\/\/.+\/$/);
  });
});

describe("years of experience", () => {
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const toMonthIndex = (value: string): number => {
    if (/present/i.test(value)) {
      const now = new Date();
      return now.getFullYear() * 12 + now.getMonth();
    }
    const [month, year] = value.split(" ");
    return Number(year) * 12 + MONTHS.indexOf(month!);
  };

  it("says 3+ years everywhere it states a figure", () => {
    const stat = resume.profile.highlights.find((h) => /experience/i.test(h.label));
    expect(stat?.value).toBe("3+ yrs");
    expect(resume.profile.summary).toContain("3+ years of full-stack experience");
    expect(resume.profile.summary).not.toContain("~3");
  });

  it("backs the 3+ claim with the employment dates", () => {
    const months = resume.experience.reduce((sum, job) => sum + toMonthIndex(job.end) - toMonthIndex(job.start), 0);
    expect(months).toBeGreaterThanOrEqual(36);
  });
});

describe("certifications", () => {
  const CERT_URL = "https://udemy-certificate.s3.amazonaws.com/pdf/UC-8975733c-f7c5-4c66-86ab-078ad1ea9e7c.pdf";
  const typescript = () => resume.certifications.filter((c) => /typescript/i.test(c.title));

  it("lists the Udemy TypeScript course in place of the old entry, linked to its certificate", () => {
    expect(typescript()).toHaveLength(1);
    expect(typescript()[0]).toMatchObject({
      title: "Understanding TypeScript",
      issuer: "Udemy",
      year: "2026",
      href: CERT_URL,
    });
  });

  it("explains that the certificate was issued to the employer's Udemy account", () => {
    expect(typescript()[0]!.note).toMatch(/employer's Udemy account/);
  });

  it("links certificates over https only", () => {
    for (const c of resume.certifications) {
      if (c.href) expect(c.href).toMatch(/^https:\/\//);
    }
  });
});
