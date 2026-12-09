import { useState, type FormEvent } from "react";
import { Check, Copy, Mail, Radio } from "lucide-react";
import { resume } from "@/data/resume";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useClock } from "@/hooks/useClock";
import { useCopy } from "@/hooks/useCopy";
import { formatClock, zoneAbbreviation } from "@/lib/clock";
import { whatsappHref } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

interface Line {
  readonly key?: string;
  readonly value: string;
}

const { profile, skills, principles } = resume;

function coreStack(): Line[] {
  const seen = new Set<string>();
  return skills.slice(0, 3).map((group) => {
    const items = group.items.filter((item) => !seen.has(item));
    items.forEach((item) => seen.add(item));
    return { key: group.category.toLowerCase(), value: items.join(" · ") };
  });
}

const COMMANDS: Record<string, () => Line[]> = {
  whoami: () => [{ value: profile.name }, { value: profile.title }, { value: profile.location }],
  "stack --core": coreStack,
  principles: () => principles.map((p, i) => ({ key: String(i + 1).padStart(2, "0"), value: p.title })),
  status: () => [
    { key: "status", value: profile.availability },
    { key: "zone", value: profile.timezone },
    { key: "reply", value: "usually within a day" },
  ],
  contact: () => [
    { key: "email", value: profile.email },
    { key: "phone", value: profile.phone },
    { key: "whatsapp", value: whatsappHref(profile.phone).replace("https://", "") },
  ],
};

const CHIPS = Object.keys(COMMANDS);

function run(input: string): Line[] {
  const command = input.trim().toLowerCase();
  if (command === "help") return [{ value: `commands: ${CHIPS.join(", ")}` }];
  if (command === "stack") return coreStack();
  const fn = COMMANDS[command];
  return fn ? fn() : [{ value: `command not found: ${command}. Try help.` }];
}

function Terminal() {
  const [command, setCommand] = useState("whoami");
  const [output, setOutput] = useState<Line[]>(() => run("whoami"));
  const [draft, setDraft] = useState("");

  const exec = (input: string) => {
    setCommand(input.trim());
    setOutput(run(input));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!draft.trim()) return;
    exec(draft);
    setDraft("");
  };

  return (
    <div className="glass relative overflow-hidden rounded-2xl shadow-xl shadow-black/5">
      <span aria-hidden className="glow-top absolute inset-x-0 top-0 h-px" />
      <div className="flex items-center gap-2 border-b border-slate-200/70 px-4 py-3 dark:border-white/[0.06]">
        <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
        <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
        <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-brand-400/80" />
        <span className="ml-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">karthik@portfolio: ~</span>
      </div>

      <div className="flex flex-wrap gap-1.5 border-b border-slate-200/70 px-4 py-3 dark:border-white/[0.06]">
        {CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            aria-pressed={command === chip}
            onClick={() => exec(chip)}
            className={cn(
              "rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors",
              command === chip
                ? "border-brand-500/50 bg-brand-500/15 text-brand-700 dark:text-brand-300"
                : "border-slate-200 text-slate-600 hover:border-brand-400/60 hover:text-brand-600 dark:border-white/10 dark:text-slate-400 dark:hover:text-brand-300",
            )}
          >
            {chip}
          </button>
        ))}
      </div>

      <div
        role="log"
        aria-label="Terminal output"
        aria-live="polite"
        className="min-h-[13.5rem] px-4 py-4 font-mono text-[13px] leading-relaxed"
      >
        <p className="text-slate-500 dark:text-slate-400">
          <span className="text-brand-600 dark:text-brand-400">$</span> {command}
        </p>
        <ul key={command} className="mt-2 animate-fade-up space-y-1">
          {output.map((line, i) => (
            <li key={`${line.key ?? ""}${i}`} className="flex gap-3">
              {line.key && <span className="w-24 shrink-0 text-slate-400 dark:text-slate-500">{line.key}</span>}
              <span className={cn("text-slate-800 dark:text-slate-100", i === 0 && !line.key && "font-semibold text-brand-700 dark:text-brand-300")}>
                {line.value}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-slate-200/70 px-4 py-3 font-mono text-[13px] dark:border-white/[0.06]">
        <span aria-hidden className="text-brand-600 dark:text-brand-400">❯</span>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          aria-label="Type a command"
          placeholder="type help"
          autoComplete="off"
          spellCheck={false}
          className="w-full bg-transparent text-slate-800 placeholder:text-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-600"
        />
      </form>
    </div>
  );
}

function LiveSignal() {
  const now = useClock();
  return (
    <div className="glass rounded-2xl p-5">
      <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
        <Radio size={13} aria-hidden className="text-brand-500" /> Live signal
      </p>
      <p className="mt-3 font-display text-4xl font-bold tabular-nums tracking-tight text-slate-900 dark:text-white">
        {formatClock(now, profile.timezone)}
        <span className="ml-2 align-middle font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
          {zoneAbbreviation(now, profile.timezone)}
        </span>
      </p>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Local time in {profile.location.split(",")[0]}</p>
      <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-700 dark:text-brand-300">
        <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
        <span>{profile.availability}</span>
      </p>
    </div>
  );
}

function EmailCard() {
  const { copied, copy } = useCopy();
  return (
    <div className="glass rounded-2xl p-5">
      <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
        <Mail size={13} aria-hidden className="text-brand-500" /> Email
      </p>
      <a href={`mailto:${profile.email}`} className="mt-3 block break-all text-sm font-medium text-slate-900 hover:text-brand-600 dark:text-white dark:hover:text-brand-300">
        {profile.email}
      </a>
      <button
        type="button"
        onClick={() => copy(profile.email)}
        className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:text-slate-200 dark:hover:text-brand-300"
      >
        {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
        {copied ? "Copied" : "Copy email"}
      </button>
    </div>
  );
}

export function About() {
  return (
    <Section id="about">
      <SectionHeading eyebrow="01 · Profile" title="Interactive profile" description={profile.summary} />
      <div className="grid gap-5 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <Terminal />
        </Reveal>
        <Reveal className="grid gap-5 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1" delay={120}>
          <LiveSignal />
          <EmailCard />
        </Reveal>
      </div>
    </Section>
  );
}
