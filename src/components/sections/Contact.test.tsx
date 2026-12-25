import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Contact } from "@/components/sections/Contact";
import { resume } from "@/data/resume";

describe("<Contact />", () => {
  it("composes the visitor's note into a WhatsApp message, with no form backend", async () => {
    render(<Contact onAskAI={() => {}} />);
    await userEvent.type(screen.getByLabelText(/your name/i), "Asha");
    await userEvent.type(screen.getByLabelText(/message/i), "Hello there");
    const link = screen.getByRole("link", { name: /send on whatsapp/i });
    const href = link.getAttribute("href") ?? "";
    expect(href.startsWith("https://wa.me/917812856527?text=")).toBe(true);
    expect(decodeURIComponent(href.split("text=")[1]!)).toContain("Hello there");
    expect(decodeURIComponent(href.split("text=")[1]!)).toContain("Asha");
  });

  it("composes the same note into an email", async () => {
    render(<Contact onAskAI={() => {}} />);
    await userEvent.type(screen.getByLabelText(/message/i), "Role at Acme");
    const href = screen.getByRole("link", { name: /send by email/i }).getAttribute("href") ?? "";
    expect(href.startsWith(`mailto:${resume.profile.email}?`)).toBe(true);
    expect(decodeURIComponent(href)).toContain("Role at Acme");
  });

  it("offers a vCard download", () => {
    render(<Contact onAskAI={() => {}} />);
    const link = screen.getByRole("link", { name: /save contact/i });
    expect(link.getAttribute("href")).toMatch(/^data:text\/vcard/);
    expect(link).toHaveAttribute("download", "Karthikeyan-Subramanian.vcf");
  });
});
