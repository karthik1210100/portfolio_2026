import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AssistantPanel from "@/components/assistant/AssistantPanel";
import { resume } from "@/data/resume";

describe("<AssistantPanel />", () => {
  it("is a labelled modal dialog that says where its answers come from", () => {
    render(<AssistantPanel onClose={() => {}} />);
    const dialog = screen.getByRole("dialog", { name: /portfolio assistant/i });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(screen.getByText(/answers come from this site/i)).toBeInTheDocument();
  });

  it("answers a suggested question", async () => {
    render(<AssistantPanel onClose={() => {}} />);
    await userEvent.click(screen.getByRole("button", { name: resume.assistant.suggestions[0] }));
    const log = screen.getByRole("log");
    expect(log).toHaveTextContent(resume.assistant.suggestions[0]!);
    expect(log).toHaveTextContent(/TypeScript/);
  });

  it("answers a typed question on Enter", async () => {
    render(<AssistantPanel onClose={() => {}} />);
    await userEvent.type(screen.getByRole("textbox", { name: /ask/i }), "where are you based{Enter}");
    expect(screen.getByRole("log")).toHaveTextContent("Coimbatore");
  });

  it("closes on Escape", async () => {
    const onClose = vi.fn();
    render(<AssistantPanel onClose={onClose} />);
    await userEvent.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalled();
  });
});
