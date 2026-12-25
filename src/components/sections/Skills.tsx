import { useEffect, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import {
  Blocks, Cloud, Code, CreditCard, Database, Gauge, LayoutTemplate, ScrollText, Server, ShieldCheck, Undo2, Wrench, type LucideIcon,
} from "lucide-react";
import { resume } from "@/data/resume";
import { skillEvidence } from "@/lib/evidence";
import type { SkillGroup } from "@/types/resume";
import { Reveal } from "@/components/ui/Reveal";
import { Toolkit } from "@/components/skills/Toolkit";
import { WavingRobot } from "@/components/skills/WavingRobot";
import { skillArt } from "@/components/skills/logos";

const GROUP_ICONS: Record<string, LucideIcon> = {
  Languages: Code,
  Backend: Server,
  Frontend: LayoutTemplate,
  "Databases & Background Jobs": Database,
  "Testing & Quality": Gauge,
  "Engineering Practice": ScrollText,
  "Auth & Security": ShieldCheck,
  "Cloud, Infra & CI/CD": Cloud,
  "Payments & Monitoring": CreditCard,
  Tooling: Wrench,
};

/** A full-height polygon whose left edge is a wave drifting from `top` to `bottom` percent. */
function wave(top: number, bottom: number): string {
  const steps = 48;
  const edge = Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    return `${(top + (bottom - top) * t + 7 * Math.sin(t * Math.PI * 3)).toFixed(2)}% ${(t * 100).toFixed(2)}%`;
  });
  return `polygon(100% 0, ${edge.join(", ")}, 100% 100%)`;
}
const WAVES = { "--wave-shut": wave(108, 138), "--wave-open": wave(-34, -8) } as CSSProperties;

function Group({ group }: { group: SkillGroup }) {
  const [picked, setPicked] = useState<string | null>(null);
  const Glyph = GROUP_ICONS[group.category] ?? Blocks;
  const evidence = picked ? skillEvidence(picked, resume) : [];
  return (
    <Reveal className="skill-group">
      <h3>
        <Glyph aria-hidden /> {group.category}
      </h3>
      <ul className="skill-tiles">
        {group.items.map((skill) => {
          const art = skillArt(skill);
          return (
            <li key={skill} className="max-w-full">
              <button type="button" className="skill inkfill" aria-pressed={picked === skill} onClick={() => setPicked(picked === skill ? null : skill)}>
                <span className="skill-icon" style={{ "--hue": art.hue } as CSSProperties} aria-hidden>
                  {art.src ? <img src={art.src} alt="" width={31} height={31} data-dark-logo={art.mono || undefined} /> : <art.Glyph />}
                </span>
                <span className="skill-label">{skill}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div role="status">
        {picked && (
          <p className="evidence">
            <strong>{picked}</strong> · {evidence.length > 0 ? evidence.join(", ") : `Part of my ${group.category.toLowerCase()} toolbox`}
          </p>
        )}
      </div>
    </Reveal>
  );
}

const wantsToolkit = () => window.location.hash === "#toolkit";

/** Skills on the front, the AI toolkit on the back; a wave wipes between them. */
export function Skills() {
  const [open, setOpen] = useState(wantsToolkit);
  const layout = useRef<HTMLDivElement>(null);

  // Links to #toolkit, from anywhere on the page or another site, open the back.
  useEffect(() => {
    const onHash = () => wantsToolkit() && setOpen(true);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const flip = () => {
    const node = layout.current;
    const before = node?.getBoundingClientRect().height ?? 0;
    flushSync(() => setOpen(!open));
    // Leaving the toolkit clears its hash, so the same link works again.
    if (open && wantsToolkit()) window.history.replaceState(null, "", "#skills");
    if (!node?.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const after = node.getBoundingClientRect().height;
    node.animate([{ height: `${before}px` }, { height: `${after}px` }], { duration: 750, easing: "cubic-bezier(.45, 0, .2, 1)" });
  };

  return (
    <section id="skills" className="skills" data-open={open} style={WAVES} aria-label="Skills and AI toolkit">
      <div ref={layout} className="relative">
        <div className="skills-face" inert={open}>
          <div className="wrap">
            <h2 className="headline">
              Skills<span>.</span>
            </h2>
            <div className="skill-groups">
              {resume.skills.map((group) => (
                <Group key={group.category} group={group} />
              ))}
            </div>
          </div>
        </div>
        <div id="toolkit" className="skills-face toolkit" inert={!open}>
          <Toolkit />
        </div>
      </div>
      <div className="wave-switch-row">
        <div className="wrap relative">
          <button type="button" className="wave-switch" aria-expanded={open} aria-controls="toolkit" aria-label={open ? "Back to skills" : "Show the AI toolkit"} onClick={flip}>
            {open ? <Undo2 size={20} aria-hidden /> : <WavingRobot />}
          </button>
        </div>
      </div>
    </section>
  );
}
