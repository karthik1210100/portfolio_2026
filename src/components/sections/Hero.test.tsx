import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Hero } from "@/components/sections/Hero";
import { resume } from "@/data/resume";

describe("<Hero />", () => {
  it("renders the candidate name as the top-level heading", () => {
    render(<Hero />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveAccessibleName(resume.profile.name);
  });

  it("is the #hero section the page and the reference link to", () => {
    const { container } = render(<Hero />);
    const section = container.querySelector("section#hero");
    expect(section).not.toBeNull();
    expect(section?.querySelector("h1")).not.toBeNull();
  });

  it("links the primary CTA to the projects section", () => {
    render(<Hero />);
    const cta = screen.getByRole("link", { name: /view projects/i });
    expect(cta).toHaveAttribute("href", "#projects");
  });

  it("links the owner's profiles and email", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute("target", "_blank");
    expect(screen.getByRole("link", { name: "Email" })).toHaveAttribute("href", `mailto:${resume.profile.email}`);
    expect(screen.getByRole("link", { name: "WhatsApp" }).getAttribute("href")).toMatch(/^https:\/\/wa\.me\/917812856527/);
  });

  it("switches the theme from the desk lamp", async () => {
    render(<Hero />);
    const lamp = screen.getByRole("button", { name: /desk lamp/i });
    expect(lamp).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(lamp);
    expect(document.documentElement).toHaveClass("dark");
    await userEvent.click(lamp);
    expect(document.documentElement).not.toHaveClass("dark");
  });

  it("offers a downloadable résumé with the configured filename", () => {
    render(<Hero />);
    const link = screen.getByRole("link", { name: /download résumé/i });
    // URL is built from BASE_URL (so it works under a Pages subpath); it must
    // end with the configured filename and trigger a download.
    expect(link.getAttribute("href")?.endsWith(resume.profile.resumeFileName)).toBe(true);
    expect(link).toHaveAttribute("download", resume.profile.resumeFileName);
  });
});
