import { describe, expect, it } from "vitest";
import { buildVCard, vcardHref } from "@/lib/vcard";

const person = {
  name: "Karthikeyan Subramanian",
  title: "Product / Full-Stack Engineer",
  email: "someone@example.com",
  phone: "+91 78128 56527",
  url: "https://example.com/portfolio/",
  location: "Coimbatore, Tamil Nadu, India",
};

describe("vCard", () => {
  const card = buildVCard(person);

  it("is a vCard 3.0 with CRLF line endings", () => {
    expect(card.startsWith("BEGIN:VCARD\r\nVERSION:3.0\r\n")).toBe(true);
    expect(card.endsWith("END:VCARD\r\n")).toBe(true);
  });

  it("carries the name, title, email, phone and site", () => {
    expect(card).toContain("FN:Karthikeyan Subramanian\r\n");
    expect(card).toContain("N:Subramanian;Karthikeyan;;;\r\n");
    expect(card).toContain("TITLE:Product / Full-Stack Engineer\r\n");
    expect(card).toContain("EMAIL;TYPE=INTERNET:someone@example.com\r\n");
    expect(card).toContain("TEL;TYPE=CELL:+917812856527\r\n");
    expect(card).toContain("URL:https://example.com/portfolio/\r\n");
  });

  it("escapes commas and semicolons in text values", () => {
    expect(card).toContain("ADR;TYPE=WORK:;;Coimbatore\\, Tamil Nadu\\, India;;;;\r\n");
  });

  it("is served as a data URL a browser can download", () => {
    expect(vcardHref(person)).toMatch(/^data:text\/vcard;charset=utf-8,BEGIN%3AVCARD/);
  });
});
