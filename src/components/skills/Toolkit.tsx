import { FileJson, Plug, Puzzle, ShieldCheck, Workflow, type LucideIcon } from "lucide-react";
import { resume } from "@/data/resume";
import type { ToolkitItem } from "@/types/resume";

const KINDS: Record<ToolkitItem["kind"], LucideIcon> = { plugin: Puzzle, mcp: Plug, workflow: Workflow, guardrail: ShieldCheck };

/** The back of the skills section: how AI agents fit into the work. */
export function Toolkit() {
  const base = import.meta.env.BASE_URL;
  const stance = resume.principles.find((p) => p.icon === "ai");
  return (
    <div className="wrap">
      <h2 className="headline">
        AI-assisted development<span>.</span>
      </h2>
      <div className="toolkit-grid">
        <div>
          <p className="lead">
            How I build with AI agents day to day. The three agent skills I publish are in{" "}
            <a className="text-link" href="#projects">
              Featured work
            </a>
            , under Agent skills.
          </p>
          {stance && <blockquote>{stance.description}</blockquote>}
          <div className="note-card">
            <FileJson size={20} aria-hidden />
            <p>
              <strong>Agents can read this site too</strong>
              <a href={`${base}llms.txt`}>llms.txt</a>, <a href={`${base}resume.json`}>resume.json</a> and schema.org data are generated
              from the same source as this page.
            </p>
          </div>
        </div>
        <ul className="tools">
          {resume.toolkit.map((item) => {
            const Glyph = KINDS[item.kind];
            return (
              <li key={item.name}>
                <h3 className="tool-name">
                  <span className="tool-icon" aria-hidden>
                    <Glyph size={18} />
                  </span>
                  {item.href ? (
                    <a className="text-link" href={item.href} target="_blank" rel="noreferrer noopener">
                      {item.name}
                    </a>
                  ) : (
                    item.name
                  )}
                </h3>
                <p>{item.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
