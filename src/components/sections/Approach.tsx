import type { CSSProperties } from "react";
import { resume } from "@/data/resume";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, principleIconName } from "@/components/ui/Icon";

const TINTS = ["#cdb9f0", "#b8dfc9", "#f5c9ae", "#bcd9ef", "#f3bfcd"];

export function Approach() {
  return (
    <section id="approach" className="band bg-[var(--band-soft)]" aria-labelledby="approach-title">
      <div className="wrap">
        <h2 id="approach-title" className="headline">
          How I work<span>.</span>
        </h2>
        <ul className="principles">
          {resume.principles.map((principle, i) => (
            <li key={principle.title} className="principle" style={{ "--tint": TINTS[i % TINTS.length] } as CSSProperties}>
              <Reveal delay={i * 70}>
                <Icon name={principleIconName(principle.icon)} />
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
