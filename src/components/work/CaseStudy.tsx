import type { CSSProperties, Ref } from "react";
import { ExternalLink } from "lucide-react";
import type { ProjectItem } from "@/types/resume";
import { CopyCommand } from "@/components/ui/CopyCommand";
import { NODE_COLOURS, NODE_ICONS } from "@/components/work/EcosystemMap";
import { shortName } from "@/components/work/project";

/** Full project details in a native dialog: Escape, focus trap and backdrop come with it. */
export function CaseStudy({ project, image, ref }: { project: ProjectItem; image?: string; ref: Ref<HTMLDialogElement> }) {
  const name = shortName(project);
  const links = project.links ?? [];

  return (
    <dialog ref={ref} className="study" aria-label={name} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
      <form method="dialog" className="study-bar">
        <strong>{name}</strong>
        <button className="study-close inkfill" aria-label="Close case study">
          <span aria-hidden className="text-2xl leading-none">×</span>
        </button>
      </form>
      <p>{project.tech.join(" · ")}</p>
      {image && <img src={image} width={1200} height={750} loading="lazy" decoding="async" alt={`${name} live demo`} />}

      <h4>What it is</h4>
      <p>{project.description}</p>

      {project.ecosystem && (
        <>
          <h4>How it fits together</h4>
          <ul className="parts">
            {project.ecosystem.nodes.map((node, i) => {
              const Glyph = NODE_ICONS[node.icon];
              return (
                <li key={node.label} style={{ "--node": NODE_COLOURS[i] } as CSSProperties}>
                  <Glyph aria-hidden />
                  <div>
                    <strong>{node.label}</strong>
                    <p>{node.note}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}
      {project.flow && (
        <>
          <h4 className="mb-3">How it fits together</h4>
          <ol className="steps">
            {project.flow.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </>
      )}
      {project.result && (
        <>
          <h4>What the measurement found</h4>
          <p>{project.result}</p>
        </>
      )}
      {project.install && (
        <>
          <h4>Install</h4>
          <CopyCommand command={project.install} name={project.name} />
        </>
      )}

      {links.length > 0 && (
        <div className="folder">
          {links.map((link, i) => (
            <a key={link.href} href={link.href} target="_blank" rel="noreferrer noopener" style={{ "--i": i - (links.length - 1) / 2 } as CSSProperties}>
              {link.label}
              <span>
                Open <ExternalLink size={12} aria-hidden />
              </span>
            </a>
          ))}
          <b aria-hidden>Project links</b>
        </div>
      )}
    </dialog>
  );
}
