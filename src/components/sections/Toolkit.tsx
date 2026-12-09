import type { ComponentType } from "react";
import { ArrowUpRight, Bot, Check, Copy, FileJson, FileText, Plug, Puzzle, ShieldCheck, Workflow } from "lucide-react";
import { resume } from "@/data/resume";
import type { ToolkitItem } from "@/types/resume";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useCopy } from "@/hooks/useCopy";

const KIND: Record<ToolkitItem["kind"], { label: string; icon: ComponentType<{ size?: number; className?: string; "aria-hidden"?: boolean }> }> = {
  plugin: { label: "Plugin", icon: Puzzle },
  mcp: { label: "MCP", icon: Plug },
  workflow: { label: "Workflow", icon: Workflow },
  guardrail: { label: "Guardrail", icon: ShieldCheck },
};

function InstallCommand({ command, name }: { command: string; name: string }) {
  const { copied, copy } = useCopy();
  return (
    <div className="mt-5 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-3 pr-1.5 dark:border-white/[0.07] dark:bg-black/30">
      <span aria-hidden className="font-mono text-[11px] text-brand-600 dark:text-brand-400">$</span>
      <code className="scrollbar-none min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-[11px] text-slate-700 dark:text-slate-300">{command}</code>
      <button
        type="button"
        onClick={() => copy(command)}
        aria-label={copied ? `Copied install command for ${name}` : `Copy install command for ${name}`}
        className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900 dark:hover:bg-white/10 dark:hover:text-white"
      >
        {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
      </button>
    </div>
  );
}

export function Toolkit() {
  const oss = resume.projects.filter((p) => p.kind === "oss");
  const base = import.meta.env.BASE_URL;

  return (
    <Section id="toolkit">
      <SectionHeading
        eyebrow="06 · AI toolkit"
        title="Plugins, skills and MCP in the loop"
        description="How I build with AI agents, and the open-source skills I publish. Each one installs with a single command."
      />

      <div className="grid gap-4 md:grid-cols-3">
        {oss.map((p, i) => (
          <Reveal key={p.name} delay={i * 90} className="glass group relative flex flex-col overflow-hidden rounded-2xl p-6">
            <span aria-hidden className="glow-top absolute inset-x-0 top-0 h-px opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="flex items-start justify-between gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500/15 text-brand-600 dark:text-brand-300">
                <Bot size={20} aria-hidden />
              </span>
              {p.links?.[0] && (
                <a
                  href={p.links[0].href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${p.name} on GitHub`}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-brand-300"
                >
                  GitHub <ArrowUpRight size={12} aria-hidden />
                </a>
              )}
            </div>
            <h3 className="mt-4 font-mono text-[15px] font-semibold text-slate-900 dark:text-white">{p.name}</h3>
            {p.category && <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{p.category}</p>}
            <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.description}</p>
            {p.install && <InstallCommand command={p.install} name={p.name} />}
          </Reveal>
        ))}
      </div>

      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {resume.toolkit.map((item, i) => {
          const kind = KIND[item.kind];
          const Glyph = kind.icon;
          return (
            <Reveal key={item.name} delay={(i % 3) * 70} className="rounded-2xl border border-slate-200 p-5 transition-colors hover:border-brand-400/40 dark:border-white/[0.07]">
              <div className="flex items-center gap-2">
                <Glyph size={16} aria-hidden className="text-brand-600 dark:text-brand-400" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">{kind.label}</span>
              </div>
              <h3 className="mt-3 text-[15px] font-semibold text-slate-900 dark:text-white">
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noreferrer noopener" className="hover:text-brand-600 dark:hover:text-brand-300">
                    {item.name}
                  </a>
                ) : (
                  item.name
                )}
              </h3>
              <p className="mt-1.5 text-pretty text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.description}</p>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-10 flex flex-col gap-4 rounded-2xl border border-dashed border-brand-500/40 bg-brand-500/[0.04] p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl">
          <p className="font-semibold text-slate-900 dark:text-white">This site is readable by AI agents</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            An agent or MCP fetch tool can read the plain files instead of the page: llms.txt, a JSON Resume file, and
            schema.org data in the HTML. All three are generated at build time from the same data as this page.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <a href={`${base}llms.txt`} className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 font-mono text-xs font-semibold text-white dark:bg-white dark:text-slate-950">
            <FileText size={14} aria-hidden /> llms.txt
          </a>
          <a href={`${base}resume.json`} className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-4 py-2 font-mono text-xs font-semibold text-slate-700 dark:border-white/15 dark:text-slate-200">
            <FileJson size={14} aria-hidden /> resume.json
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
