import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { Experience } from "@/components/sections/Experience";
import { wedgePath } from "@/components/experience/WorkflowRing";
import { resume } from "@/data/resume";

const steps = resume.experience[0]!.workflow!;

describe("<Experience />", () => {
  it("shows every job with its dates and every achievement", () => {
    render(<Experience />);
    for (const job of resume.experience) {
      const article = screen.getByRole("article", { name: job.role });
      expect(article).toHaveTextContent(`${job.start}–${job.end}`);
      for (const achievement of job.achievements) expect(within(article).getByText(achievement)).toBeInTheDocument();
    }
  });

  it("shows a ring step's note while it has focus, and hides it on Escape", () => {
    const { container } = render(<Experience />);
    const shown = () => container.querySelectorAll('.ring-note[data-shown="true"]');
    expect(shown()).toHaveLength(0);
    const button = screen.getByRole("button", { name: steps[3]!.label });
    fireEvent.focus(button);
    expect(shown()).toHaveLength(1);
    expect(shown()[0]).toHaveTextContent(steps[3]!.note);
    fireEvent.keyDown(button, { key: "Escape" });
    expect(shown()).toHaveLength(0);
  });

  it("draws wedges that stay inside the ring's own square for any count", () => {
    for (const count of [5, 6, 8]) {
      const numbers = wedgePath(count).match(/-?\d+(\.\d+)?/g)!.map(Number);
      expect(numbers.every((n) => n >= 0 && n <= 400)).toBe(true);
    }
  });
});
