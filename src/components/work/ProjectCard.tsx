import { useRef, type CSSProperties } from "react";
import type { ProjectItem } from "@/types/resume";
import { ActionPill } from "@/components/ui/ActionPill";
import { CaseStudy } from "@/components/work/CaseStudy";
import { EcosystemMap } from "@/components/work/EcosystemMap";
import { shortName, screenshotOf } from "@/components/work/project";

const TINTS = ["#cdb9f0", "#b8dfc9", "#f5c9ae", "#bcd9ef", "#f3bfcd", "#f5d7a5"];
const NODES = ["#a3e4ce", "#c7bafb", "#ffca96"];

/** Card art for projects without a public screen: their request path, or their install command. */
function Art({ project }: { project: ProjectItem }) {
  if (project.flow) {
    return (
      <div className="art art-flow" aria-hidden>
        {project.flow.map((step, i) => (
          <span key={step} style={{ "--node": NODES[i % NODES.length] } as CSSProperties}>
            {step}
          </span>
        ))}
      </div>
    );
  }
  return (
    <div className="art art-shell" aria-hidden>
      <div className="art-bar">
        {["#ffab84", "#fff0c4", "#86c8a0"].map((dot) => (
          <i key={dot} style={{ "--dot": dot } as CSSProperties} />
        ))}
        <span>{project.name}</span>
      </div>
      <code>
        <em>$</em> {project.install}
        {"\n\n"}
        <span className="ok"># {project.category}</span>
        {"\n"}
        {project.tech.map((t) => `- ${t}`).join("\n")}
      </code>
    </div>
  );
}

export function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const name = shortName(project);
  const image = screenshotOf(project);
  const open = () => {
    dialog.current?.showModal();
    if (dialog.current) dialog.current.scrollTop = 0;
  };

  return (
    <article className="showcase" data-featured={project.featured} style={{ "--tint": TINTS[index % TINTS.length] } as CSSProperties}>
      {project.ecosystem ? (
        <EcosystemMap ecosystem={project.ecosystem} />
      ) : (
        <button type="button" className="preview" onClick={open} aria-label={`Explore ${name}`}>
          {image ? <img src={image} width={1200} height={750} loading="lazy" decoding="async" alt="" /> : <Art project={project} />}
        </button>
      )}
      <div className="story">
        <p className="eyebrow">{project.category}</p>
        <h3 className="title">{name}</h3>
        <p>{project.description}</p>
        <div className="links">
          <ActionPill size="sm" onClick={open} aria-label={`Case study: ${name}`}>
            Case study
          </ActionPill>
          {project.links?.map((link) => (
            <ActionPill key={link.href} size="sm" href={link.href} aria-label={`${name}: ${link.label}`}>
              {link.label}
            </ActionPill>
          ))}
        </div>
      </div>
      <CaseStudy ref={dialog} project={project} image={image} />
    </article>
  );
}
