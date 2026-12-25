import { Check, Copy } from "lucide-react";
import { useCopy } from "@/hooks/useCopy";

/** An install command with a copy button. */
export function CopyCommand({ command, name }: { command: string; name: string }) {
  const { copied, copy } = useCopy();
  return (
    <div className="command">
      <code tabIndex={0}>{command}</code>
      <button
        type="button"
        className="inkfill"
        onClick={() => copy(command)}
        aria-label={copied ? `Copied install command for ${name}` : `Copy install command for ${name}`}
      >
        {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
      </button>
    </div>
  );
}
