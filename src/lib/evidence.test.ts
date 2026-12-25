import { describe, expect, it } from "vitest";
import { skillEvidence } from "@/lib/evidence";
import { resume } from "@/data/resume";

describe("skillEvidence", () => {
  it("matches a skill to the projects and jobs that name it", () => {
    expect(skillEvidence("React.js", resume)).toEqual(expect.arrayContaining(["Dezinersknot", "Lingaasys Technology", "Mallow Technologies Pvt. Ltd."]));
    expect(skillEvidence("Cashfree (escrow / payouts / KYC)", resume)).toContain("Dezinersknot");
  });

  it("matches whole words only", () => {
    expect(skillEvidence("Git", resume)).not.toContain("ship-loop");
    expect(skillEvidence("Ruby", resume)).not.toContain("Influencer Platform Microservice");
  });

  it("claims nothing for a skill that is not mentioned", () => {
    expect(skillEvidence("Bootstrap", resume)).toEqual([]);
  });
});
