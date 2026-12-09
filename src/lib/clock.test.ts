import { describe, expect, it } from "vitest";
import { formatClock, zoneAbbreviation } from "@/lib/clock";

describe("live clock", () => {
  const instant = new Date("2026-12-09T12:51:42Z");

  it("formats the time in the owner's time zone, 24-hour, with seconds", () => {
    expect(formatClock(instant, "Asia/Kolkata")).toBe("18:21:42");
  });

  it("does not depend on the visitor's time zone", () => {
    expect(formatClock(instant, "UTC")).toBe("12:51:42");
  });

  it("names the zone briefly", () => {
    expect(zoneAbbreviation(instant, "Asia/Kolkata")).toMatch(/^(IST|GMT\+5:30)$/);
  });
});
