import { useRef, type CSSProperties } from "react";
import { usePauseOffscreen } from "@/hooks/usePauseOffscreen";

/** The little robot that waves you over to the AI toolkit. */
export function WavingRobot() {
  const root = useRef<HTMLSpanElement>(null);
  usePauseOffscreen(root);
  return (
    <span ref={root} className="block w-full" aria-hidden>
      <span className="robot-says">
        {Array.from("AI toolkit", (letter, i) => (
          <span key={i} style={{ "--i": i } as CSSProperties}>
            {letter}
          </span>
        ))}
      </span>
      <svg className="robot" viewBox="0 0 80 80">
        <path d="M39 15V8" stroke="#8f70ae" strokeWidth="3" />
        <circle cx="39" cy="7" r="4" fill="#ff9a70" />
        <g className="robot-arm">
          <path d="M60 50c7-2 10-10 9-20" fill="none" stroke="#b48fd0" strokeWidth="7" strokeLinecap="round" />
          <circle cx="69" cy="26" r="6" fill="#ffab84" />
        </g>
        <path d="M18 52c-7 3-9 9-8 15" fill="none" stroke="#b48fd0" strokeWidth="7" strokeLinecap="round" />
        <rect x="17" y="46" width="44" height="28" rx="12" fill="#b48fd0" />
        <rect x="29" y="54" width="20" height="11" rx="5.5" fill="#ffe9b8" />
        <circle cx="35" cy="59.500" r="2" fill="#914969" />
        <circle cx="43" cy="59.500" r="2" fill="#5c9a80" />
        <rect x="13" y="15" width="52" height="35" rx="14" fill="#cdb1e2" />
        <rect x="19" y="22" width="40" height="21" rx="10" fill="#33243b" />
        <path d="M30 29v5m18-5v5" stroke="#ffc6a6" strokeWidth="4.500" strokeLinecap="round" />
        <path d="M35 37q4 3 8 0" stroke="#ffc6a6" strokeWidth="2.200" fill="none" strokeLinecap="round" />
      </svg>
    </span>
  );
}
