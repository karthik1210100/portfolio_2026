import { useState } from "react";
import { resume } from "@/data/resume";
import type { ProjectItem } from "@/types/resume";
import { ActionPill } from "@/components/ui/ActionPill";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/work/ProjectCard";

type Kind = NonNullable<ProjectItem["kind"]>;

const FILTERS: readonly { kind: Kind; label: string }[] = [
  { kind: "product", label: "Products" },
  { kind: "lab", label: "AI builds" },
  { kind: "oss", label: "Agent skills" },
];

export function Projects() {
  const [kind, setKind] = useState<Kind>("product");
  const shown = resume.projects.filter((p) => (p.kind ?? "product") === kind);

  return (
    <section id="projects" className="band" aria-labelledby="work-title">
      <div className="wrap">
        <div className="work-heading">
          <h2 id="work-title" className="headline">
            Featured work<span>.</span>
          </h2>
          <div className="filters" role="group" aria-label="Filter projects">
            {FILTERS.map((f) => (
              <ActionPill key={f.kind} size="sm" aria-pressed={kind === f.kind} aria-controls="project-list" onClick={() => setKind(f.kind)}>
                {f.label}
              </ActionPill>
            ))}
          </div>
        </div>
        <p className="sr-only" role="status">
          {shown.length} projects shown
        </p>
        <ul id="project-list" className="project-grid">
          {shown.map((project, i) => (
            <Reveal as="li" key={project.name} delay={(i % 2) * 90} className={project.featured ? "min-[761px]:col-span-2" : undefined}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
