import { useEffect, useRef } from "react";
import { resume } from "@/data/resume";
import type { ExperienceItem } from "@/types/resume";
import { Reveal } from "@/components/ui/Reveal";
import { WorkflowRing } from "@/components/experience/WorkflowRing";
import { LaptopArt } from "@/components/experience/LaptopArt";

function JobArt({ job }: { job: ExperienceItem }) {
  if (job.workflow) return <WorkflowRing steps={job.workflow} label={`What I do at ${job.organization}`} />;
  if (job.illustration) return <LaptopArt labels={job.illustration} />;
  return null;
}

export function Experience() {
  const first = useRef<HTMLElement>(null);

  // The first panel sticks while the next slides over it. A panel taller than
  // the window has to scroll to its end first, so its height feeds the offset.
  useEffect(() => {
    const node = first.current;
    if (!node || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => node.style.setProperty("--panel-height", `${node.offsetHeight}px`));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="experience" aria-labelledby="experience-title">
      {resume.experience.map((job, i) => (
        <article key={job.organization} ref={i === 0 ? first : undefined} className="job" aria-labelledby={`job-${i}`}>
          <div className="wrap job-grid">
            {i === 0 && (
              <h2 id="experience-title" className="headline">
                Experience<span>.</span>
              </h2>
            )}
            <Reveal className="job-copy">
              <p className="eyebrow">
                {job.start}–{job.end}
              </p>
              <h3 id={`job-${i}`} className="title">
                {job.role}
              </h3>
              <p className="company">{job.organization}</p>
              {job.summary && <p className="summary">{job.summary}</p>}
              <ul>
                {job.achievements.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </Reveal>
            <div className="job-art">
              <JobArt job={job} />
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
