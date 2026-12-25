import type { CSSProperties } from "react";
import { resume } from "@/data/resume";
import type { SocialLink } from "@/types/resume";
import { Icon } from "@/components/ui/Icon";

const GRADIENT: Record<SocialLink["icon"], [string, string]> = {
  github: ["#252139", "#7046a0"],
  linkedin: ["#0754aa", "#087c9e"],
  mail: ["#913d63", "#c4623f"],
  phone: ["#5a3f86", "#914969"],
  globe: ["#3b4a86", "#5a3f86"],
  whatsapp: ["#0b6b4f", "#21804a"],
};

/** Round profile links that stretch into a labelled gradient on hover or focus. */
export function Socials({ show, label }: { show: readonly SocialLink["icon"][]; label: string }) {
  const links = resume.profile.socials.filter((s) => show.includes(s.icon));
  return (
    <ul className="socials" aria-label={label}>
      {links.map((s) => {
        const [from, to] = GRADIENT[s.icon];
        const external = s.href.startsWith("http");
        return (
          <li key={s.label}>
            <a
              href={s.href}
              aria-label={s.label}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer noopener" : undefined}
              style={{ "--from": from, "--to": to } as CSSProperties}
            >
              <Icon name={s.icon} size={22} />
              <b aria-hidden>{s.label}</b>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
