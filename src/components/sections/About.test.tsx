import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { About } from "@/components/sections/About";
import { resume } from "@/data/resume";

describe("<About /> interactive profile", () => {
  it("starts with `whoami` output: name and role", () => {
    render(<About />);
    const output = screen.getByRole("log", { name: /terminal output/i });
    expect(within(output).getByText(resume.profile.name)).toBeInTheDocument();
    expect(within(output).getByText(resume.profile.title)).toBeInTheDocument();
  });

  it("runs a command when its button is pressed and prints the result", async () => {
    render(<About />);
    await userEvent.click(screen.getByRole("button", { name: "stack --core" }));
    const output = screen.getByRole("log", { name: /terminal output/i });
    expect(within(output).getByText(/TypeScript/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "stack --core" })).toHaveAttribute("aria-pressed", "true");
  });

  it("shows the owner's availability", () => {
    render(<About />);
    expect(screen.getAllByText(resume.profile.availability).length).toBeGreaterThan(0);
  });

  it("copies the email address to the clipboard", async () => {
    const user = userEvent.setup();
    render(<About />);
    await user.click(screen.getByRole("button", { name: /copy email/i }));
    expect(await navigator.clipboard.readText()).toBe(resume.profile.email);
    expect(screen.getByRole("button", { name: /copied/i })).toBeInTheDocument();
  });
});
