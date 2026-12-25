import { useState, type CSSProperties, type FormEvent } from "react";
import { resume } from "@/data/resume";
import { ActionPill } from "@/components/ui/ActionPill";
import { Reveal } from "@/components/ui/Reveal";
import { useClock } from "@/hooks/useClock";
import { useCopy } from "@/hooks/useCopy";
import { formatClock, zoneAbbreviation } from "@/lib/clock";
import { whatsappHref } from "@/lib/whatsapp";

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
    <div className="monitor">
      <div className="screen">
        <div className="art-bar" aria-hidden>
          {["#ffab84", "#fff0c4", "#86c8a0"].map((dot) => (
            <i key={dot} style={{ "--dot": dot } as CSSProperties} />
          ))}
          <span>karthik@portfolio: ~</span>
        </div>
        <div className="screen-chips">
          {CHIPS.map((chip) => (
            <button key={chip} type="button" aria-pressed={command === chip} onClick={() => exec(chip)}>
              {chip}
            </button>
          ))}
        </div>
        <div role="log" aria-label="Terminal output" aria-live="polite" className="screen-out">
          <p>
            <span className="text-[#ffab84]">$</span> {command}
          </p>
          <ul key={command} className="mt-2 animate-fade-up">
            {output.map((line, i) => (
              <li key={`${line.key ?? ""}${i}`}>
                {line.key && <b>{line.key}</b>}
                <span>{line.value}</span>
              </li>
            ))}
          </ul>
        </div>
        <form onSubmit={onSubmit} className="screen-in">
          <span aria-hidden className="text-[#ffab84]">❯</span>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="Type a command"
            placeholder="type help"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
          />
        </form>
      </div>
    </div>
  );
}

function LiveSignal() {
  const now = useClock();
  return (
    <p className="signal">
      <i aria-hidden />
      <span>{profile.availability}</span>
      <span aria-hidden>·</span>
      <span>
        <time dateTime={now.toISOString()}>{formatClock(now, profile.timezone)}</time> {zoneAbbreviation(now, profile.timezone)} in{" "}
        {profile.location.split(",")[0]}
      </span>
    </p>
  );
}

export function About() {
  const { copied, copy } = useCopy();
  return (
    <section id="about" className="band" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <Reveal>
          <h2 id="about-title" className="headline">
            About<span>.</span>
          </h2>
          <LiveSignal />
          <p className="lead">{profile.summary}</p>
          <dl className="facts">
            {profile.highlights.map((h) => (
              <div key={h.label}>
                <dt>{h.label}</dt>
                <dd>{h.value}</dd>
              </div>
            ))}
          </dl>
          <div className="actions">
            <ActionPill href={`${import.meta.env.BASE_URL}${profile.resumeFullFileName}`} download={profile.resumeFullFileName}>
              Full résumé (2 pages)
            </ActionPill>
            <ActionPill onClick={() => copy(profile.email)} aria-live="polite">
              {copied ? "Email copied" : "Copy email"}
            </ActionPill>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <Terminal />
        </Reveal>
      </div>
    </section>
  );
}
