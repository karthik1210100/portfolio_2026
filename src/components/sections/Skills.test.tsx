import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Skills } from "@/components/sections/Skills";

describe("<Skills /> tech matrix", () => {
  it("shows every skill under All", () => {
    render(<Skills />);
    expect(screen.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Hono")).toBeInTheDocument();
    expect(screen.getByText("Tailwind CSS")).toBeInTheDocument();
  });

  it("filters to one category and back", async () => {
    render(<Skills />);
    await userEvent.click(screen.getByRole("button", { name: "Backend" }));
    expect(screen.getByText("Hono")).toBeInTheDocument();
    expect(screen.queryByText("Tailwind CSS")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getByText("Tailwind CSS")).toBeInTheDocument();
  });
});
