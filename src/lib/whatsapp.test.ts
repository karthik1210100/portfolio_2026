import { describe, expect, it } from "vitest";
import { whatsappHref, whatsappNumber } from "@/lib/whatsapp";

describe("whatsapp links", () => {
  it("reduces a display phone number to the digits wa.me expects", () => {
    expect(whatsappNumber("+91 78128 56527")).toBe("917812856527");
  });

  it("builds a wa.me link with no message", () => {
    expect(whatsappHref("+91 78128 56527")).toBe("https://wa.me/917812856527");
  });

  it("URL-encodes a prefilled message", () => {
    expect(whatsappHref("+91 78128 56527", "Hi Karthik & team?")).toBe(
      "https://wa.me/917812856527?text=Hi%20Karthik%20%26%20team%3F",
    );
  });

  it("refuses a number too short to be a phone number", () => {
    expect(() => whatsappNumber("12 34")).toThrow(/phone/i);
  });
});
