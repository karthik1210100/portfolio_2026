import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Dock } from "@/components/layout/Dock";
import { resume } from "@/data/resume";

describe("<Dock /> quick navigation", () => {
  it("is a labelled navigation landmark", () => {
    render(<Dock onAskAI={() => {}} />);
    expect(screen.getByRole("navigation", { name: /quick navigation/i })).toBeInTheDocument();
  });

  it("links WhatsApp to wa.me with the owner's number, in a new tab, safely", () => {
    render(<Dock onAskAI={() => {}} />);
    const link = screen.getByRole("link", { name: /whatsapp/i });
    expect(link.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/917812856527(\?text=.+)?$/);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });

  it("opens the assistant from the Ask AI button", async () => {
    const onAskAI = vi.fn();
    render(<Dock onAskAI={onAskAI} />);
    await userEvent.click(screen.getByRole("button", { name: /ask ai/i }));
    expect(onAskAI).toHaveBeenCalledOnce();
  });

  it("offers the résumé download", () => {
    render(<Dock onAskAI={() => {}} />);
    const link = screen.getByRole("link", { name: /résumé/i });
    expect(link).toHaveAttribute("download", resume.profile.resumeFileName);
  });
});
