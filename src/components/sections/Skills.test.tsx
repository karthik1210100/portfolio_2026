import { afterEach, describe, expect, it } from "vitest";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Skills } from "@/components/sections/Skills";
import { resume } from "@/data/resume";

afterEach(() => window.history.replaceState(null, "", "/"));

const toolkit = () => document.getElementById("toolkit")!;

describe("<Skills />", () => {
  it("shows every skill, grouped", () => {
    render(<Skills />);
    for (const group of resume.skills) {
      expect(screen.getByRole("heading", { name: group.category })).toBeInTheDocument();
      for (const skill of group.items) expect(screen.getAllByRole("button", { name: skill }).length).toBeGreaterThan(0);
    }
  });

  it("shows where a skill was used when it is picked, and hides it again", async () => {
    render(<Skills />);
    const hono = screen.getByRole("button", { name: "Hono" });
    await userEvent.click(hono);
    expect(hono).toHaveAttribute("aria-pressed", "true");
    expect(document.querySelector(".evidence")).toHaveTextContent("Dezinersknot");
    await userEvent.click(hono);
    expect(document.querySelector(".evidence")).toBeNull();
  });
});

describe("<Skills /> AI toolkit side", () => {
  it("is out of reach until the robot is pressed, then lists every item", async () => {
    render(<Skills />);
    expect(toolkit()).toHaveAttribute("inert");
    await userEvent.click(screen.getByRole("button", { name: /show the ai toolkit/i }));
    expect(toolkit()).not.toHaveAttribute("inert");
    for (const item of resume.toolkit) expect(toolkit()).toHaveTextContent(item.description);
    await userEvent.click(screen.getByRole("button", { name: /back to skills/i }));
    expect(toolkit()).toHaveAttribute("inert");
  });

  it("opens from a #toolkit link, on load and later, and clears the hash on the way back", async () => {
    window.history.replaceState(null, "", "/#toolkit");
    render(<Skills />);
    expect(toolkit()).not.toHaveAttribute("inert");
    await userEvent.click(screen.getByRole("button", { name: /back to skills/i }));
    expect(window.location.hash).toBe("#skills");
    window.history.replaceState(null, "", "/#toolkit");
    act(() => void window.dispatchEvent(new Event("hashchange")));
    expect(toolkit()).not.toHaveAttribute("inert");
  });
});
