import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { FilePenLine, Handshake, Landmark, Layers, MessagesSquare, Scale, type LucideIcon } from "lucide-react";
import type { EcosystemNode, ProjectEcosystem } from "@/types/resume";

export const NODE_ICONS: Record<EcosystemNode["icon"], LucideIcon> = {
  posting: FilePenLine,
  proposal: Handshake,
  escrow: Landmark,
  messaging: MessagesSquare,
  dispute: Scale,
};
export const NODE_COLOURS = ["#a3e4ce", "#c7bafb", "#9fdafa", "#ffca96", "#f6afc4"];

const HUB = [50, 49] as const;
const SPOTS = [[17, 32], [50, 17], [83, 32], [72, 79], [28, 79]] as const;

/** The product as a tilting map: pick a part to read what it does. */
export function EcosystemMap({ ecosystem }: { ecosystem: ProjectEcosystem }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const scene = useRef<HTMLDivElement>(null);
  const nodes = ecosystem.nodes.slice(0, SPOTS.length);
  const active = hovered ?? selected;

  const tilt = (event: PointerEvent) => {
    if (event.pointerType === "touch" || !scene.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    scene.current.style.setProperty("--yaw", `${((event.clientX - box.left) / box.width - 0.5) * 11}deg`);
    scene.current.style.setProperty("--pitch", `${(0.5 - (event.clientY - box.top) / box.height) * 9}deg`);
  };
  const level = () => {
    scene.current?.style.setProperty("--yaw", "0deg");
    scene.current?.style.setProperty("--pitch", "0deg");
  };

  return (
    <div className="map" role="group" aria-label={`Explore the parts of ${ecosystem.hub}`} onPointerMove={tilt} onPointerLeave={level}>
      <div ref={scene} className="map-scene">
        <svg className="map-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          {nodes.map((node, i) => (
            <line key={node.label} x1={HUB[0]} y1={HUB[1]} x2={SPOTS[i]![0]} y2={SPOTS[i]![1]} data-active={active === i} />
          ))}
        </svg>
        <div className="map-hub">
          <Layers aria-hidden /> {ecosystem.hub}
        </div>
        {nodes.map((node, i) => {
          const Glyph = NODE_ICONS[node.icon];
          return (
            <button
              key={node.label}
              type="button"
              className="map-node"
              aria-pressed={selected === i}
              data-active={active === i}
              style={{ left: `${SPOTS[i]![0]}%`, top: `${SPOTS[i]![1]}%`, "--node": NODE_COLOURS[i] } as CSSProperties}
              onClick={() => setSelected(selected === i ? null : i)}
              onPointerEnter={(e) => e.pointerType !== "touch" && setHovered(i)}
              onPointerLeave={() => setHovered(null)}
            >
              <Glyph aria-hidden /> {node.label}
            </button>
          );
        })}
      </div>
      <p className="map-caption" role="status">
        {active === null ? "Pick a part of the marketplace to see what it does." : nodes[active]!.note}
      </p>
    </div>
  );
}
