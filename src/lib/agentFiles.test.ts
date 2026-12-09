import { describe, expect, it } from "vitest";
import { buildJsonLd, buildJsonResume, buildLlmsTxt, buildStaticFallback } from "@/lib/agentFiles";
import { resume } from "@/data/resume";

const site = "https://example.com/portfolio/";

describe("agent-readable files", () => {
  it("resume.json carries the certificate URL for a linked certification", () => {
    const json = buildJsonResume(resume, site) as { certificates: { name: string; issuer: string; url?: string }[] };
    expect(json.certificates).toContainEqual(
      expect.objectContaining({ name: "Understanding TypeScript", issuer: "Udemy", url: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-8975733c-f7c5-4c66-86ab-078ad1ea9e7c.pdf" }),
    );
  });

  it("llms.txt opens with the name and a one-line summary, then sections with links", () => {
    const txt = buildLlmsTxt(resume, site);
    const lines = txt.split("\n");
    expect(lines[0]).toBe(`# ${resume.profile.name}`);
    expect(txt).toContain(`> ${resume.profile.title}`);
    expect(txt).toContain("## Experience");
    expect(txt).toContain("## Open-source agent skills");
    expect(txt).toContain("https://github.com/karthik1210100/ship-loop");
    expect(txt).toContain("## Contact");
    expect(txt).toContain(`${site}resume.json`);
  });

  it("resume.json follows the JSON Resume shape", () => {
    const json = buildJsonResume(resume, site) as {
      basics: { name: string; email: string; url: string; profiles: { network: string }[] };
      work: { name: string; position: string }[];
      skills: { name: string; keywords: string[] }[];
    };
    expect(json.basics.name).toBe(resume.profile.name);
    expect(json.basics.email).toBe(resume.profile.email);
    expect(json.basics.url).toBe(site);
    expect(json.basics.profiles.map((p) => p.network)).toContain("GitHub");
    expect(json.work[0]!.position).toBe(resume.experience[0]!.role);
    expect(json.skills.length).toBe(resume.skills.length);
  });

  it("JSON-LD describes a schema.org Person with sameAs links", () => {
    const ld = buildJsonLd(resume, site) as Record<string, unknown>;
    expect(ld["@context"]).toBe("https://schema.org");
    expect(ld["@type"]).toBe("Person");
    expect(ld.name).toBe(resume.profile.name);
    expect(ld.sameAs).toContain("https://github.com/karthik1210100");
  });

  it("the no-JavaScript fallback is escaped HTML with the name as h1", () => {
    const html = buildStaticFallback({
      ...resume,
      profile: { ...resume.profile, tagline: "Rails <script>alert(1)</script> & React" },
    });
    expect(html).toContain(`<h1>${resume.profile.name}</h1>`);
    expect(html).toContain("Rails &lt;script&gt;alert(1)&lt;/script&gt; &amp; React");
    expect(html).not.toContain("<script>");
  });
});
