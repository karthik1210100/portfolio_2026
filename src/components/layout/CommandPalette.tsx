import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { CornerDownLeft, Search } from "lucide-react";
import { NAV_ITEMS } from "@/config/navigation";
import { resume } from "@/data/resume";
import { useTheme } from "@/hooks/useTheme";
import { useCopy } from "@/hooks/useCopy";
import { whatsappHref } from "@/lib/whatsapp";
import { OPEN_PALETTE_EVENT } from "@/components/layout/Navbar";
import { cn } from "@/lib/cn";

interface Action {
  readonly id: string;
  readonly label: string;
  readonly group: "Actions" | "Go to";
  readonly keywords?: string;
  readonly run: () => void;
}

const { profile } = resume;

function openExternal(href: string) {
  window.open(href, "_blank", "noopener,noreferrer");
}

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
  // replaceState is silent; the skills section listens for this to open its toolkit side.
  window.dispatchEvent(new Event("hashchange"));
}

export function CommandPalette({ onAskAI }: { onAskAI: () => void }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toggleTheme } = useTheme();
  const { copy } = useCopy();

  const actions = useMemo<Action[]>(() => {
    const social = (icon: string) => profile.socials.find((s) => s.icon === icon)?.href;
    const github = social("github");
    const linkedin = social("linkedin");
    return [
      { id: "ask", label: "Ask AI about Karthikeyan", group: "Actions", keywords: "assistant chat question", run: onAskAI },
      { id: "whatsapp", label: "Chat on WhatsApp", group: "Actions", keywords: "message phone", run: () => openExternal(whatsappHref(profile.phone)) },
      { id: "email", label: "Send an email", group: "Actions", keywords: "mail contact", run: () => (window.location.href = `mailto:${profile.email}`) },
      { id: "copy", label: "Copy email address", group: "Actions", keywords: "clipboard mail", run: () => copy(profile.email) },
      {
        id: "resume",
        label: "Download résumé",
        group: "Actions",
        keywords: "resume cv pdf",
        run: () => {
          const a = document.createElement("a");
          a.href = `${import.meta.env.BASE_URL}${profile.resumeFileName}`;
          a.download = profile.resumeFileName;
          a.click();
        },
      },
      { id: "theme", label: "Toggle light / dark theme", group: "Actions", keywords: "mode appearance", run: toggleTheme },
      ...(github ? [{ id: "github", label: "Open GitHub", group: "Actions" as const, keywords: "code repos", run: () => openExternal(github) }] : []),
      ...(linkedin ? [{ id: "linkedin", label: "Open LinkedIn", group: "Actions" as const, keywords: "profile", run: () => openExternal(linkedin) }] : []),
      { id: "go-hero", label: "Go to top", group: "Go to", keywords: "home hero", run: () => goTo("hero") },
      ...NAV_ITEMS.map((n) => ({ id: `go-${n.id}`, label: `Go to ${n.label}`, group: "Go to" as const, run: () => goTo(n.id) })),
    ];
  }, [onAskAI, toggleTheme, copy]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => `${a.label} ${a.keywords ?? ""}`.toLowerCase().includes(q));
  }, [actions, query]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      inputRef.current?.focus();
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  if (!open) return null;

  const close = () => setOpen(false);
  const runAt = (index: number) => {
    const action = results[index];
    if (!action) return;
    close();
    action.run();
  };

  const onKeyDown = (event: ReactKeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      runAt(active);
    } else if (event.key === "Escape") {
      event.preventDefault();
      close();
    }
  };

  let lastGroup = "";

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[14vh]">
      <div aria-hidden onClick={close} className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="relative w-full max-w-lg animate-fade-up overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-slate-900"
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 dark:border-white/[0.07]">
          <Search size={16} aria-hidden className="text-slate-400" />
          <input
            ref={inputRef}
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-results"
            aria-activedescendant={results[active] ? `palette-${results[active].id}` : undefined}
            aria-label="Search actions and sections"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Type a command or search…"
            autoComplete="off"
            className="h-12 w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white"
          />
          <kbd className="rounded border border-slate-200 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 dark:border-white/10">esc</kbd>
        </div>
        <ul id="palette-results" role="listbox" aria-label="Results" className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-slate-500">No matches</li>}
          {results.map((action, i) => {
            const header = action.group !== lastGroup ? action.group : null;
            lastGroup = action.group;
            return (
              <li key={action.id} role="presentation">
                {header && (
                  <p aria-hidden className="px-3 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                    {header}
                  </p>
                )}
                <div
                  id={`palette-${action.id}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseMove={() => setActive(i)}
                  onClick={() => runAt(i)}
                  className={cn(
                    "flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm",
                    i === active ? "bg-brand-500/15 text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-300",
                  )}
                >
                  {action.label}
                  {i === active && <CornerDownLeft size={14} aria-hidden className="text-brand-600 dark:text-brand-300" />}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
