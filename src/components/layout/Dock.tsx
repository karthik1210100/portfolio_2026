import type { ComponentType, ReactNode } from "react";
import { Briefcase, Cpu, FileText, House, Mail, Puzzle, Sparkles, SquareTerminal } from "lucide-react";
import { resume } from "@/data/resume";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappHref } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

type Glyph = ComponentType<{ size?: number; className?: string; "aria-hidden"?: boolean }>;

const SECTIONS: ReadonlyArray<{ href: string; label: string; icon: Glyph; desktopOnly?: boolean }> = [
  { href: "#hero", label: "Top", icon: House, desktopOnly: true },
  { href: "#about", label: "Profile", icon: SquareTerminal },
  { href: "#skills", label: "Stack", icon: Cpu },
  { href: "#projects", label: "Work", icon: Briefcase },
  { href: "#toolkit", label: "AI toolkit", icon: Puzzle },
  { href: "#contact", label: "Contact", icon: Mail },
];

const item =
  "group relative grid h-9 w-9 shrink-0 place-items-center rounded-xl sm:h-10 sm:w-10 text-slate-600 transition-all hover:-translate-y-0.5 hover:bg-slate-900/[0.06] hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white";

function Tip({ children }: { children: ReactNode }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:block dark:bg-white dark:text-slate-950"
    >
      {children}
    </span>
  );
}

export function Dock({ onAskAI }: { onAskAI: () => void }) {
  const { profile } = resume;
  const first = profile.name.split(" ")[0];

  return (
    <nav aria-label="Quick navigation" className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-3">
      <div className="glass scrollbar-none flex max-w-full items-center gap-0.5 overflow-x-auto rounded-2xl p-1.5 shadow-2xl shadow-black/20">
        {SECTIONS.map(({ href, label, icon: Glyph, desktopOnly }) => (
          <a key={href} href={href} aria-label={label} className={cn(item, desktopOnly && "hidden sm:grid")}>
            <Glyph size={18} aria-hidden />
            <Tip>{label}</Tip>
          </a>
        ))}

        <span aria-hidden className="mx-1 h-6 w-px shrink-0 bg-slate-200 dark:bg-white/10" />

        <a
          href={`${import.meta.env.BASE_URL}${profile.resumeFileName}`}
          download={profile.resumeFileName}
          aria-label="Download résumé"
          className={item}
        >
          <FileText size={18} aria-hidden />
          <Tip>Résumé</Tip>
        </a>
        <button type="button" onClick={onAskAI} aria-label="Ask AI about me" className={cn(item, "text-brand-600 dark:text-brand-300")}>
          <Sparkles size={18} aria-hidden />
          <Tip>Ask AI</Tip>
        </button>
        <a
          href={whatsappHref(profile.phone, `Hi ${first}, I found your portfolio and would like to talk.`)}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="Chat on WhatsApp"
          className="group relative ml-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-500 sm:h-10 sm:w-10 text-slate-950 transition-all hover:-translate-y-0.5 hover:bg-brand-400"
        >
          <WhatsAppIcon size={19} />
          <Tip>WhatsApp</Tip>
        </a>
      </div>
    </nav>
  );
}
