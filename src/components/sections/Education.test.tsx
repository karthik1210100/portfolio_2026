import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Education } from "@/components/sections/Education";

describe("<Education /> certifications", () => {
  it("links a certification to its certificate, in a new tab", () => {
    render(<Education />);
    const link = screen.getByRole("link", { name: /understanding typescript/i });
    expect(link).toHaveAttribute("href", "https://udemy-certificate.s3.amazonaws.com/pdf/UC-8975733c-f7c5-4c66-86ab-078ad1ea9e7c.pdf");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });

  it("leaves certifications without a certificate URL as plain text", () => {
    render(<Education />);
    expect(screen.getByText("Frontend Developer Certification").closest("a")).toBeNull();
  });
});
