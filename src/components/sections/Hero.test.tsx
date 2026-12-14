import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Hero } from "@/components/sections/Hero";
import { resume } from "@/data/resume";

describe("<Hero />", () => {
  it("renders the candidate name as the top-level heading", () => {
    render(<Hero />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent(resume.profile.name);
  });

  it("is the #hero section the page and the reference link to", () => {
    const { container } = render(<Hero />);
    const section = container.querySelector("section#hero");
    expect(section).not.toBeNull();
    expect(section?.querySelector("h1")).not.toBeNull();
  });

  it("renders a stat chip for every highlight", () => {
    render(<Hero />);
    for (const highlight of resume.profile.highlights) {
      expect(screen.getByText(highlight.label)).toBeInTheDocument();
    }
  });

  it("links the primary CTA to the projects section", () => {
    render(<Hero />);
    const cta = screen.getByRole("link", { name: /view projects/i });
    expect(cta).toHaveAttribute("href", "#projects");
  });

  it("exposes an email contact action", () => {
    render(<Hero />);
    const mail = screen.getByRole("link", { name: /get in touch/i });
    expect(mail).toHaveAttribute("href", `mailto:${resume.profile.email}`);
  });

  it("offers a downloadable résumé with the configured filename", () => {
    render(<Hero />);
    const link = screen.getByRole("link", { name: /download résumé/i });
    // URL is built from BASE_URL (so it works under a Pages subpath); it must
    // end with the configured filename and trigger a download.
    expect(link.getAttribute("href")?.endsWith(resume.profile.resumeFileName)).toBe(true);
    expect(link).toHaveAttribute("download", resume.profile.resumeFileName);
  });

  it("also offers the full two-page résumé as a separate download", () => {
    render(<Hero />);
    const link = screen.getByRole("link", { name: /full résumé/i });
    expect(link.getAttribute("href")?.endsWith(resume.profile.resumeFullFileName)).toBe(true);
    expect(link).toHaveAttribute("download", resume.profile.resumeFullFileName);
  });
});
