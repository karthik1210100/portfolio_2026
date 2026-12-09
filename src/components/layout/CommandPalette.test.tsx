import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CommandPalette } from "@/components/layout/CommandPalette";

describe("<CommandPalette />", () => {
  it("opens with Ctrl+K and filters actions as you type", async () => {
    render(<CommandPalette onAskAI={() => {}} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await userEvent.keyboard("{Control>}k{/Control}");
    expect(screen.getByRole("dialog", { name: /command palette/i })).toBeInTheDocument();
    await userEvent.type(screen.getByRole("combobox"), "whats");
    expect(screen.getByRole("option", { name: /whatsapp/i })).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: /experience/i })).not.toBeInTheDocument();
  });

  it("runs the highlighted action on Enter", async () => {
    const onAskAI = vi.fn();
    render(<CommandPalette onAskAI={onAskAI} />);
    await userEvent.keyboard("{Control>}k{/Control}");
    await userEvent.type(screen.getByRole("combobox"), "ask{Enter}");
    expect(onAskAI).toHaveBeenCalledOnce();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
