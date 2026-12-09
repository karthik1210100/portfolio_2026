interface WhatsAppIconProps {
  className?: string;
  size?: number | string;
  strokeWidth?: number | string;
  "aria-hidden"?: boolean;
}

/** WhatsApp-style glyph (speech bubble with handset). lucide has no brand icons. */
export function WhatsAppIcon({ className, size = 20, strokeWidth = 1.8, "aria-hidden": ariaHidden = true }: WhatsAppIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={ariaHidden}
    >
      <path d="M3.6 20.4l1.25-4.05A8.5 8.5 0 1 1 7.9 19.5z" />
      <path
        d="M9.1 8.3c.25-.5.55-.55.85-.55h.45c.2 0 .4.1.5.38l.68 1.62c.1.24.04.5-.12.68l-.5.58c.42.92 1.2 1.7 2.12 2.12l.58-.5c.18-.16.44-.22.68-.12l1.62.68c.28.1.38.3.38.5v.45c0 .3-.05.6-.55.85-.82.42-1.95.5-3.4-.33a8.2 8.2 0 0 1-2.96-2.96c-.83-1.45-.75-2.58-.33-3.4z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}
