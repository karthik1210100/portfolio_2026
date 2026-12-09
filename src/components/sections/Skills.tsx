import { useMemo, useState } from "react";
import { resume } from "@/data/resume";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const ALL = "All";

function monogram(item: string): string {
  const words = item.replace(/[^\p{L}\p{N}\s]/gu, " ").trim().split(/\s+/);
  const letters = words.length > 1 ? words[0]![0]! + words[1]![0]! : item.replace(/[^\p{L}\p{N}]/gu, "").slice(0, 2);
  return letters.toUpperCase();
}

export function Skills() {
  const { skills } = resume;
  const [filter, setFilter] = useState(ALL);

  const tiles = useMemo(() => {
    const groups = filter === ALL ? skills : skills.filter((g) => g.category === filter);
    const seen = new Set<string>();
    return groups.flatMap((g) =>
      g.items.filter((item) => !seen.has(item) && seen.add(item)).map((item) => ({ item, category: g.category })),
    );
  }, [filter, skills]);

  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="03 · Tech matrix"
        title="The stack, end to end"
        description="From language and framework down to payments, infra and security. Filter by layer."
      />

      <Reveal>
        <div role="group" aria-label="Filter skills by layer" className="scrollbar-none -mx-5 mb-6 flex gap-1.5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {[ALL, ...skills.map((g) => g.category)].map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                filter === category
                  ? "border-transparent bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                  : "border-slate-200 text-slate-600 hover:border-brand-400/60 hover:text-slate-900 dark:border-white/10 dark:text-slate-400 dark:hover:text-white",
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <ul aria-live="polite" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {tiles.map(({ item, category }, i) => (
            <li
              key={`${filter}-${item}`}
              style={{ animationDelay: `${Math.min(i, 20) * 18}ms` }}
              className="glass group flex animate-fade-up items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:border-brand-400/50"
            >
              <span
                aria-hidden
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-brand-500/20 to-accent-400/10 font-mono text-[10px] font-bold text-brand-700 transition-colors group-hover:from-brand-500/35 dark:text-brand-300"
              >
                {monogram(item)}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-medium text-slate-800 dark:text-slate-100" title={item}>
                  {item}
                </span>
                {filter === ALL && (
                  <span aria-hidden className="block truncate text-[10px] text-slate-400 dark:text-slate-500">{category}</span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
