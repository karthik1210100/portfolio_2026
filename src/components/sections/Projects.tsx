import { useState } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { resume } from "@/data/resume";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Pill } from "@/components/ui/Pill";
import { cn } from "@/lib/cn";

const work = resume.projects.filter((p) => (p.kind ?? "product") === "product");
const lab = resume.projects.filter((p) => p.kind === "lab");

const shortName = (name: string) => name.split(" — ")[0]!;
const host = (href: string) => href.replace(/^https?:\/\//, "").replace(/\/$/, "");

export function Projects() {
  const [selected, setSelected] = useState(0);
  const project = work[selected] ?? work[0]!;
  const primary = project.links?.[0];

  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="05 · Selected work"
        title="Production systems, shipped"
        description="Escrow payments, real-time messaging and a cleanly bounded microservice. Pick one to preview."
      />

      <div className="grid gap-5 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <ol className="flex flex-col gap-2" aria-label="Projects">
            {work.map((p, i) => (
              <li key={p.name}>
                <button
                  type="button"
                  aria-pressed={selected === i}
                  aria-controls="project-preview"
                  onClick={() => setSelected(i)}
                  onMouseEnter={() => setSelected(i)}
                  className={cn(
                    "group flex w-full items-start gap-4 rounded-2xl border px-4 py-4 text-left transition-all",
                    selected === i
                      ? "border-brand-500/40 bg-brand-500/[0.07] shadow-lg shadow-brand-500/5"
                      : "border-slate-200 hover:border-slate-300 dark:border-white/[0.07] dark:hover:border-white/15",
                  )}
                >
                  <span className={cn("font-mono text-xs", selected === i ? "text-brand-600 dark:text-brand-300" : "text-slate-400")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
                      {shortName(p.name)}
                      {p.featured && (
                        <span className="rounded-full bg-brand-500/15 px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                          Featured
                        </span>
                      )}
                    </span>
                    {p.category && <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">{p.category}</span>}
                  </span>
                  <ArrowUpRight
                    size={16}
                    aria-hidden
                    className={cn("mt-1 shrink-0 transition-transform", selected === i ? "translate-x-0.5 -translate-y-0.5 text-brand-500" : "text-slate-400")}
                  />
                </button>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="lg:col-span-3" delay={100}>
          <article
            id="project-preview"
            aria-live="polite"
            className="glass relative h-full overflow-hidden rounded-2xl shadow-xl shadow-black/5"
          >
            <div className="flex items-center gap-2 border-b border-slate-200/70 px-4 py-3 dark:border-white/[0.06]">
              <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/15" />
              <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/15" />
              <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/15" />
              <span className="ml-3 flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-slate-100 px-3 py-1 font-mono text-[11px] text-slate-500 dark:bg-white/[0.05] dark:text-slate-400">
                <Lock size={11} aria-hidden />
                <span className="truncate">{primary ? host(primary.href) : "private client build"}</span>
              </span>
            </div>

            <div key={project.name} className="relative animate-fade-up p-6 sm:p-8">
              <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-500/10 blur-3xl" />
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-600 dark:text-brand-300">{project.category}</p>
              <h3 className="mt-2 text-balance font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{project.name}</h3>
              <p className="mt-4 text-pretty leading-relaxed text-slate-600 dark:text-slate-300">{project.description}</p>
              <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tech used">
                {project.tech.map((t) => (
                  <li key={t}>
                    <Pill>{t}</Pill>
                  </li>
                ))}
              </ul>
              {project.links && project.links.length > 0 && (
                <div className="mt-7 flex flex-wrap gap-2">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-slate-950"
                    >
                      {link.label}
                      <ArrowUpRight size={14} aria-hidden />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        </Reveal>
      </div>

      <div className="mt-16">
        <Reveal>
          <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">AI engineering, measured</h3>
          <p className="mt-2 max-w-2xl text-pretty text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Four personal builds from public AI-engineering briefs, made with coding agents. Each one sets its pass marks
            before the test, publishes the ones it failed, and has a live demo.
          </p>
        </Reveal>
        <ul className="mt-6 grid gap-4 md:grid-cols-2" aria-label="AI engineering builds">
          {lab.map((p, i) => (
            <Reveal as="li" key={p.name} delay={i * 90} className="glass flex flex-col rounded-2xl p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-600 dark:text-brand-300">{p.category}</p>
              <h4 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">{p.name}</h4>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.description}</p>
              <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                <span className="font-semibold">Result: </span>
                {p.result}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`Tech used in ${p.name}`}>
                {p.tech.map((t) => (
                  <li key={t}>
                    <Pill>{t}</Pill>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.links?.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${p.name}: ${link.label}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:text-slate-200 dark:hover:text-brand-300"
                  >
                    {link.label}
                    <ArrowUpRight size={13} aria-hidden />
                  </a>
                ))}
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
