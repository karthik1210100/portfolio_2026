import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Experience } from "@/components/sections/Experience";
import { resume } from "@/data/resume";

describe("<Experience /> timeline", () => {
  it("states 3+ years in the section intro", () => {
    const { container } = render(<Experience />);
    expect(container.textContent).toContain("3+ years across two full-stack teams");
    expect(container.textContent).not.toContain("~3");
  });

  // The reveal animation leaves `transform` on the element it animates, and a
  // transformed element becomes the containing block for absolute children.
  // A dot inside it is positioned from the entry's text edge instead of the
  // timeline line, and lands on the first letter of the role.
  it("keeps every timeline dot outside the animated reveal wrapper", () => {
    const { container } = render(<Experience />);
    const entries = container.querySelectorAll("ol > li");
    expect(entries).toHaveLength(resume.experience.length);
    entries.forEach((entry) => {
      const dot = entry.querySelector(":scope > span[aria-hidden]");
      expect(dot).not.toBeNull();
      expect(dot!.closest(".reveal")).toBeNull();
    });
  });
});
