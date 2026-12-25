import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Navbar } from "@/components/layout/Navbar";
import { PRIMARY_NAV } from "@/config/navigation";

describe("<Navbar />", () => {
  it("renders a link for every primary nav item", () => {
    render(<Navbar onAskAI={() => {}} />);
    for (const item of PRIMARY_NAV) {
      expect(screen.getByRole("link", { name: item.label })).toHaveAttribute("href", `#${item.id}`);
    }
  });

  it("provides a theme toggle button", () => {
    render(<Navbar onAskAI={() => {}} />);
    expect(
      screen.getByRole("button", { name: /switch to (light|dark) theme/i }),
    ).toBeInTheDocument();
  });
});
