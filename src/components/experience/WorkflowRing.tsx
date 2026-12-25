import { useEffect, useRef, useState, type CSSProperties } from "react";
import { BellRing, Bot, Boxes, FlaskConical, HandCoins, ScrollText, ShieldCheck, Workflow, type LucideIcon } from "lucide-react";
import type { WorkflowStep } from "@/types/resume";
import { usePauseOffscreen } from "@/hooks/usePauseOffscreen";

const ICONS: Record<WorkflowStep["icon"], LucideIcon> = {
  feature: Boxes,
  service: Workflow,
  spec: ScrollText,
  test: FlaskConical,
  security: ShieldCheck,
  notify: BellRing,
  payments: HandCoins,
  ai: Bot,
};

/** One wedge of the ring, centred on twelve o'clock, in a 400-unit square. */
export function wedgePath(count: number): string {
  const [outer, inner] = [186, 95];
  const half = Math.PI / count;
  const point = (radius: number, inset: number, side: 1 | -1) => {
    const a = half - inset / radius;
    return `${(200 + side * radius * Math.sin(a)).toFixed(1)} ${(200 - radius * Math.cos(a)).toFixed(1)}`;
  };
  const [o, i] = [4, 3.4];
  return `M ${point(outer, o, -1)} A ${outer} ${outer} 0 0 1 ${point(outer, o, 1)} L ${point(inner, i, 1)} A ${inner} ${inner} 0 0 0 ${point(inner, i, -1)} Z`;
}

/** The person in the middle of the ring, drawn for this page. */
function Core() {
  return (
    <svg className="ring-core" viewBox="0 0 200 170" aria-hidden>
      <ellipse cx="100" cy="150" rx="84" ry="16" fill="#3b2b43" opacity=".18" />
      <path d="M38 108h124l16 22H22z" fill="#ffe0b0" />
      <path d="M22 130h156v8H22z" fill="#f59b76" />
      <path d="M34 138h9v18h-9zm123 0h9v18h-9z" fill="#3b2b43" />
      <path d="M72 116c0-34 9-47 29-47s29 13 29 47z" fill="#8f70ae" />
      <path d="M92 60h18v14c-4 5-14 5-18 0z" fill="#c98a63" />
      <circle cx="101" cy="46" r="20" fill="#d99a70" />
      <path d="M80 46c-3-19 8-29 22-29 15 0 23 11 20 28-3-8-7-12-12-13-9 3-21 3-26 2-2 3-3 7-4 12z" fill="#33243b" />
      <path d="M90 50h.1M111 50h.1" stroke="#33243b" strokeWidth="4" strokeLinecap="round" />
      <path d="M96 57q5 4 10 0" stroke="#33243b" strokeWidth="2" fill="none" strokeLinecap="round" />
      <rect x="62" y="80" width="78" height="42" rx="5" fill="#43364f" />
      <rect x="62" y="80" width="78" height="42" rx="5" fill="none" stroke="#6b587a" strokeWidth="2" />
      <path d="m92 94-7 7 7 7m18-14 7 7-7 7" stroke="#ffc6a6" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M56 122h90l4 5H52z" fill="#cbbad6" />
      <path d="M166 122v-14m0 0c-9-1-11-8-10-13 7 1 11 6 10 13zm0 0c1-9 6-12 12-12 0 8-4 12-12 12z" stroke="#3f7763" strokeWidth="2" fill="#86c8a0" />
      <path d="M159 120h15l-2 10h-11z" fill="#b48fd0" />
    </svg>
  );
}

/**
 * A slowly turning dial of what the job involves. Hovering, focusing or
 * tapping a segment pauses it, lifts the segment and shows its note.
 */
export function WorkflowRing({ steps, label }: { steps: readonly WorkflowStep[]; label: string }) {
  const [active, setActive] = useState<number | null>(null);
  const ring = useRef<HTMLDivElement>(null);
  usePauseOffscreen(ring);

  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (!ring.current?.contains(event.target as Node)) setActive(null);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  const step = 360 / steps.length;
  const turn = (i: number) => `rotate(${i * step} 200 200)`;

  return (
    <>
      <div
        ref={ring}
        className="dial"
        role="group"
        aria-label={label}
        data-active={active !== null}
        onKeyDown={(e) => e.key === "Escape" && setActive(null)}
      >
        <svg className="ring-svg" viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden>
          <defs>
            <linearGradient id="ring-face" x2="0" y2="1">
              <stop stopColor="#fffdf9" />
              <stop offset=".4" stopColor="#f8eff6" />
              <stop offset=".85" stopColor="#e2cfe6" />
              <stop offset="1" stopColor="#f1e4f1" />
            </linearGradient>
            <linearGradient id="ring-bevel" x2="0" y2="1">
              <stop stopColor="#fff" />
              <stop offset=".55" stopColor="#ead8ec" />
              <stop offset="1" stopColor="#b08cc4" />
            </linearGradient>
            <path id="ring-wedge" d={wedgePath(steps.length)} />
            <g id="ring-wedges">
              {steps.map((s, i) => (
                <use key={s.label} href="#ring-wedge" transform={turn(i)} />
              ))}
            </g>
          </defs>
          <use className="ring-layer ring-shadow" href="#ring-wedges" />
          {Array.from({ length: 12 }, (_, i) => (
            <use
              key={i}
              className="ring-layer ring-wall"
              href="#ring-wedges"
              style={{ "--drop": `${24 - i * 2}px`, "--wall": `hsl(278 32% ${44 + i * 2}%)` } as CSSProperties}
            />
          ))}
          <use className="ring-layer ring-bevel" href="#ring-wedges" />
          <g className="ring-layer ring-top">
            {steps.map((s, i) => (
              <g key={s.label} className="ring-tile" data-raised={active === i}>
                <use href="#ring-wedge" transform={turn(i)} />
              </g>
            ))}
          </g>
          <g className="ring-layer ring-hits">
            {steps.map((s, i) => (
              <use
                key={s.label}
                href="#ring-wedge"
                transform={turn(i)}
                onPointerEnter={(e) => e.pointerType !== "touch" && setActive(i)}
                onPointerLeave={(e) => e.pointerType !== "touch" && setActive(null)}
                onClick={() => setActive(i)}
              />
            ))}
          </g>
        </svg>
        {steps.map((s, i) => {
          const Glyph = ICONS[s.icon];
          return (
            <button
              key={s.label}
              type="button"
              className="ring-step"
              data-raised={active === i}
              aria-describedby={`ring-note-${i}`}
              style={{ "--angle": `${i * step}deg` } as CSSProperties}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
            >
              <Glyph aria-hidden /> {s.label}
            </button>
          );
        })}
        <Core />
      </div>
      <div className="ring-notes">
        {active === null && <p className="ring-hint">Pick a segment to see what it covers.</p>}
        {steps.map((s, i) => {
          const Glyph = ICONS[s.icon];
          return (
            <div key={s.label} className="ring-note" data-shown={active === i}>
              <div>
                <Glyph aria-hidden />
                <strong>{s.label}</strong>
                <small aria-hidden>
                  {String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
                </small>
              </div>
              <p id={`ring-note-${i}`}>{s.note}</p>
            </div>
          );
        })}
      </div>
    </>
  );
}
