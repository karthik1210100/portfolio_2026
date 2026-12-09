import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUp, Sparkles, X } from "lucide-react";
import { resume } from "@/data/resume";
import { askAssistant, type AssistantLink } from "@/lib/assistant";
import { cn } from "@/lib/cn";

interface Message {
  readonly id: number;
  readonly from: "user" | "assistant";
  readonly text: string;
  readonly links?: readonly AssistantLink[];
}

const first = resume.profile.name.split(" ")[0];

/**
 * The portfolio assistant. Lazy-loaded when first opened. Every answer is
 * composed locally from the résumé data by `askAssistant`; nothing typed here
 * leaves the browser.
 */
export default function AssistantPanel({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>(() => [
    { id: 0, from: "assistant", text: askAssistant("", resume).text },
  ]);
  const [draft, setDraft] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  // Focus the input on open, restore focus on close, close on Escape, keep Tab inside.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    input.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panel.current) return;
      const focusable = panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input");
      if (focusable.length === 0) return;
      const firstEl = focusable[0]!;
      const lastEl = focusable[focusable.length - 1]!;
      if (event.shiftKey && document.activeElement === firstEl) {
        event.preventDefault();
        lastEl.focus();
      } else if (!event.shiftKey && document.activeElement === lastEl) {
        event.preventDefault();
        firstEl.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [onClose]);

  useEffect(() => {
    const node = log.current;
    if (node && typeof node.scrollTo === "function") node.scrollTo({ top: node.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const ask = (question: string) => {
    const q = question.trim();
    if (!q) return;
    const reply = askAssistant(q, resume);
    const userId = nextId.current++;
    const replyId = nextId.current++;
    setMessages((m) => [
      ...m,
      { id: userId, from: "user", text: q },
      { id: replyId, from: "assistant", text: reply.text, links: reply.links },
    ]);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    ask(draft);
    setDraft("");
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-end sm:justify-end sm:p-6">
      <div aria-hidden onClick={onClose} className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] sm:bg-slate-950/20" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="assistant-title"
        className="relative flex max-h-[85svh] w-full animate-fade-up flex-col overflow-hidden rounded-t-3xl border border-slate-200 bg-white shadow-2xl sm:mb-16 sm:max-h-[36rem] sm:w-[25rem] sm:rounded-3xl dark:border-white/10 dark:bg-slate-900"
      >
        <header className="flex items-start gap-3 border-b border-slate-200 px-5 py-4 dark:border-white/[0.07]">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-accent-500 text-slate-950">
            <Sparkles size={18} aria-hidden />
          </span>
          <div className="min-w-0 flex-1">
            <h2 id="assistant-title" className="font-semibold text-slate-900 dark:text-white">Portfolio assistant</h2>
            <p className="text-[11px] leading-snug text-slate-500 dark:text-slate-400">
              Answers come from this site's content only. No AI service is called and nothing you type leaves your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close assistant"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X size={16} aria-hidden />
          </button>
        </header>

        <div ref={log} role="log" aria-live="polite" aria-label="Conversation" className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
          {messages.map((m) => (
            <div key={m.id} className={cn("flex animate-fade-up", m.from === "user" ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                  m.from === "user"
                    ? "rounded-br-md bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                    : "rounded-bl-md bg-slate-100 text-slate-800 dark:bg-white/[0.06] dark:text-slate-200",
                )}
              >
                <p>{m.text}</p>
                {m.links && m.links.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.links.map((link) => {
                      const external = link.href.startsWith("http");
                      return (
                        <a
                          key={link.href}
                          href={link.href}
                          onClick={external ? undefined : onClose}
                          target={external ? "_blank" : undefined}
                          rel={external ? "noreferrer noopener" : undefined}
                          className="rounded-full bg-brand-500/15 px-2.5 py-1 text-[11px] font-semibold text-brand-700 hover:bg-brand-500/25 dark:text-brand-300"
                        >
                          {link.label}
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-200 px-4 pb-4 pt-3 dark:border-white/[0.07]">
          <div className="scrollbar-none -mx-4 mb-3 flex gap-1.5 overflow-x-auto px-4">
            {resume.assistant.suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => ask(s)}
                className="shrink-0 rounded-full border border-slate-200 px-3 py-1.5 text-[11px] font-medium text-slate-600 transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-brand-300"
              >
                {s}
              </button>
            ))}
          </div>
          <form onSubmit={onSubmit} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-3.5 pr-1.5 focus-within:border-brand-500 dark:border-white/10 dark:bg-white/[0.03]">
            <input
              ref={input}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              aria-label={`Ask a question about ${first}`}
              placeholder={`Ask about ${first}'s work…`}
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white dark:placeholder:text-slate-500"
            />
            <button
              type="submit"
              aria-label="Send question"
              disabled={!draft.trim()}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-500 text-slate-950 transition-opacity disabled:opacity-40"
            >
              <ArrowUp size={16} aria-hidden />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
