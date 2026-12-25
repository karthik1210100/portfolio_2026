import { beforeEach, describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Projects } from "@/components/sections/Projects";
import { screenshotOf } from "@/components/work/project";
import { resume } from "@/data/resume";

const ofKind = (kind: string) => resume.projects.filter((p) => (p.kind ?? "product") === kind);
const titles = () => screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);

describe("<Projects />", () => {
  beforeEach(() => {
    HTMLDialogElement.prototype.showModal = function () {
      this.open = true;
    };
  });

  it("opens on products and filters to the other kinds, so every project can be reached", async () => {
    render(<Projects />);
    expect(titles()).toEqual(ofKind("product").map((p) => p.name.split(" — ")[0]));
    await userEvent.click(screen.getByRole("button", { name: "AI builds" }));
    expect(titles()).toEqual(ofKind("lab").map((p) => p.name));
    expect(screen.getByRole("button", { name: "AI builds" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(screen.getByRole("button", { name: "Agent skills" }));
    expect(titles()).toEqual(ofKind("oss").map((p) => p.name));
  });

  it("explains a part of the flagship when it is picked", async () => {
    render(<Projects />);
    const map = screen.getByRole("group", { name: /explore the parts/i });
    const node = resume.projects.find((p) => p.featured)!.ecosystem!.nodes[2]!;
    await userEvent.click(within(map).getByRole("button", { name: node.label }));
    expect(within(map).getByRole("status")).toHaveTextContent(node.note);
  });

  it("opens a case study with the measured result and working links", async () => {
    render(<Projects />);
    await userEvent.click(screen.getByRole("button", { name: "AI builds" }));
    const project = ofKind("lab")[0]!;
    await userEvent.click(screen.getByRole("button", { name: `Case study: ${project.name}` }));
    const dialog = screen.getByRole("dialog", { name: project.name });
    expect(within(dialog).getByText(project.result!)).toBeInTheDocument();
    for (const link of project.links!) {
      expect(within(dialog).getByRole("link", { name: new RegExp(link.label) })).toHaveAttribute("href", link.href);
    }
  });

  it("has a screenshot for every AI build", () => {
    for (const project of ofKind("lab")) expect(screenshotOf(project), project.name).toBeTruthy();
  });
});
