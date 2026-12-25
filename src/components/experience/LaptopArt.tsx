import { useRef, type CSSProperties } from "react";
import { usePauseOffscreen } from "@/hooks/usePauseOffscreen";

const TAGS = [
  { x: 8, y: 34, fill: "#7a4fae", tilt: -7, arrow: "M92 78c4 26 18 42 44 50m-13-11 14 11-17 5" },
  { x: 208, y: 4, fill: "#4a5fa0", tilt: 3, arrow: "M282 48c4 16 2 28-6 42m-3-17 3 17 14-9" },
  { x: 376, y: 58, fill: "#914969", tilt: 6, arrow: "M446 104c-4 20-14 32-32 40m16-2-16 2 5-15" },
] as const;

/** A desk seen from the front: chat on the screen, three floating labels. */
export function LaptopArt({ labels }: { labels: readonly [string, string, string] }) {
  const art = useRef<HTMLDivElement>(null);
  usePauseOffscreen(art);
  const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

  return (
    <div ref={art}>
      <svg className="laptop" viewBox="0 0 520 390" role="img" aria-label={`Laptop surrounded by the labels ${labels.join(", ")}`}>
        <ellipse cx="262" cy="352" rx="236" ry="24" fill="#3b2b43" opacity=".13" />
        <path d="M46 330h432l28 16c3 9-4 14-13 14H31c-9 0-16-5-13-14z" fill="#ffe3b4" />
        <path d="M18 346h488c2 10-5 16-13 16H31c-8 0-15-6-13-16z" fill="#f59b76" />

        {/* laptop */}
        <rect x="118" y="112" width="288" height="190" rx="15" fill="#cbb3dc" />
        <rect x="124" y="118" width="276" height="178" rx="10" fill="#281f36" />
        <path d="M124 128a10 10 0 0 1 10-10h256a10 10 0 0 1 10 10v14H124z" fill="#43364f" />
        <circle cx="140" cy="130" r="4" fill="#ffab84" />
        <circle cx="154" cy="130" r="4" fill="#fff0c4" />
        <circle cx="168" cy="130" r="4" fill="#86c8a0" />
        <path d="M124 142h72v154h-62a10 10 0 0 1-10-10z" fill="#33283f" />
        {[160, 186, 212, 238].map((y, i) => (
          <g key={y}>
            <circle cx="142" cy={y} r="8" fill={["#b48fd0", "#86c8a0", "#ffab84", "#e58a9b"][i]} />
            <rect x="156" y={y - 3} width={30 - (i % 2) * 7} height="6" rx="3" fill="#6b587a" />
          </g>
        ))}
        <rect x="212" y="158" width="112" height="28" rx="12" fill="#5a4870" />
        <rect x="224" y="169" width="82" height="6" rx="3" fill="#cdb9f0" />
        <rect x="270" y="196" width="114" height="36" rx="12" fill="#ffc6a6" />
        <rect x="282" y="206" width="88" height="6" rx="3" fill="#914969" />
        <rect x="282" y="218" width="56" height="6" rx="3" fill="#b97486" />
        <rect x="212" y="242" width="58" height="26" rx="12" fill="#5a4870" />
        {[228, 241, 254].map((x, i) => (
          <circle key={x} className="typing" cx={x} cy="255" r="4" fill="#cdb9f0" style={delay(i * 0.2)} />
        ))}
        <path d="M88 302h348l26 26c4 6 0 10-7 10H69c-7 0-11-4-7-10z" fill="#e2d2ea" />
        <path d="M118 308h288l12 13H106z" fill="#a98cbf" />
        <path d="M222 324h80l3 8h-86z" fill="#c8afd8" />
        <path d="M62 332h400c1 4-2 6-7 6H69c-5 0-8-2-7-6z" fill="#a98cbf" />

        {/* mug and notebook */}
        <path d="M28 286h38v40c0 8-6 12-14 12H42c-8 0-14-4-14-12z" fill="#e58a9b" />
        <path d="M66 295h5a11 11 0 0 1 0 22h-5" fill="none" stroke="#e58a9b" strokeWidth="6" />
        <ellipse cx="47" cy="286" rx="19" ry="5" fill="#5b3340" />
        <path d="m462 336 6-46 38 5-4 43z" fill="#86c8a0" />
        <path d="m468 290 38 5-1 7-38-5z" fill="#fffaf0" />

        {TAGS.map((tag, i) => (
          <g key={labels[i]}>
            <path className="arrow" d={tag.arrow} pathLength={100} style={delay(i * 0.4)} />
            <g className="label" style={delay(i * -1.4)}>
              <g transform={`translate(${tag.x} ${tag.y}) rotate(${tag.tilt})`}>
                <rect width={labels[i]!.length * 7.6 + 44} height="36" rx="10" fill={tag.fill} />
                <circle cx="20" cy="18" r="5.5" fill="#ffc6a6" />
                <text x="34" y="22.5">{labels[i]}</text>
              </g>
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
