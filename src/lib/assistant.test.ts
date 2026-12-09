import { describe, expect, it } from "vitest";
import { askAssistant } from "@/lib/assistant";
import { resume } from "@/data/resume";

describe("portfolio assistant (local, no network)", () => {
  it("answers a stack question from the skills data", () => {
    const reply = askAssistant("What's your tech stack?", resume);
    expect(reply.topic).toBe("stack");
    expect(reply.text).toContain("TypeScript");
    expect(reply.text).toContain("Ruby on Rails");
  });

  it("answers availability with the status and a way to reach out", () => {
    const reply = askAssistant("Are you open to full-time roles?", resume);
    expect(reply.topic).toBe("availability");
    expect(reply.text).toContain(resume.profile.availability);
    expect(reply.links.some((l) => l.href.startsWith("https://wa.me/917812856527"))).toBe(true);
  });

  it("answers questions about agent plugins and MCP from the open-source work", () => {
    const reply = askAssistant("Have you built any AI plugins or used MCP?", resume);
    expect(reply.topic).toBe("ai");
    expect(reply.text).toContain("ship-loop");
  });

  it("answers location from the profile", () => {
    expect(askAssistant("Where are you based?", resume).text).toContain("Coimbatore");
  });

  it("answers experience with the years and the current role", () => {
    const reply = askAssistant("How many years of experience do you have?", resume);
    expect(reply.topic).toBe("experience");
    expect(reply.text).toContain("3+ yrs of full-stack experience");
    expect(reply.text).not.toMatch(/about 3\+/i);
    expect(reply.text).toContain(resume.experience[0]!.role);
  });

  it("names each certification with its issuer", () => {
    const reply = askAssistant("What certifications do you have?", resume);
    expect(reply.topic).toBe("education");
    expect(reply.text).toContain("Understanding TypeScript, Udemy (2026)");
  });

  it("says plainly when it cannot answer, and offers contact instead of guessing", () => {
    const reply = askAssistant("what is the airspeed of an unladen swallow", resume);
    expect(reply.topic).toBe("fallback");
    expect(reply.text).toMatch(/only answer from this site/i);
    expect(reply.links.length).toBeGreaterThan(0);
  });

  it("treats an empty question as a greeting, not an error", () => {
    expect(askAssistant("   ", resume).topic).toBe("greeting");
  });

  it("answers every suggested question it offers (no suggestion falls through)", () => {
    for (const question of resume.assistant.suggestions) {
      expect(askAssistant(question, resume).topic, question).not.toBe("fallback");
    }
  });
});
