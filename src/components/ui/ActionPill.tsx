import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

interface PillOptions {
  children: string;
  size?: "md" | "sm";
  tone?: "outline" | "peach";
  /** Replaces the arrow that slides in on hover. */
  icon?: ReactNode;
}

type LinkProps = PillOptions & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "href">;
type ButtonProps = PillOptions & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">;

/**
 * The site's one button: at rest a dot and a label; on hover the dot swells
 * into the fill while the label slides out and returns with an arrow.
 * Web links open in a new tab.
 */
export function ActionPill({ children, size = "md", tone = "outline", icon, className, ...rest }: LinkProps | ButtonProps) {
  const classes = cn("pill", size === "sm" && "pill-sm", tone === "peach" && "pill-peach", className);
  const body = (
    <>
      <span className="pill-rest">{children}</span>
      <span className="pill-over" aria-hidden>
        {children}
        {icon ?? <ArrowRight size={17} />}
      </span>
      <span className="pill-blob" aria-hidden />
    </>
  );
  if (rest.href !== undefined) {
    const external = /^https?:/.test(rest.href);
    return (
      <a className={classes} target={external ? "_blank" : undefined} rel={external ? "noreferrer noopener" : undefined} {...rest}>
        {body}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...rest}>
      {body}
    </button>
  );
}
