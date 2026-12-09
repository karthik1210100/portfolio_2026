export interface VCardPerson {
  readonly name: string;
  readonly title: string;
  readonly email: string;
  readonly phone: string;
  readonly url?: string;
  readonly location?: string;
}

/** Escapes a vCard 3.0 text value (RFC 2426 §5). */
function esc(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
}

export function buildVCard(p: VCardPerson): string {
  const parts = p.name.trim().split(/\s+/);
  const family = parts.length > 1 ? parts[parts.length - 1]! : "";
  const given = parts.length > 1 ? parts.slice(0, -1).join(" ") : parts[0]!;
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${esc(p.name)}`,
    `N:${esc(family)};${esc(given)};;;`,
    `TITLE:${esc(p.title)}`,
    `EMAIL;TYPE=INTERNET:${p.email}`,
    `TEL;TYPE=CELL:${p.phone.replace(/[^\d+]/g, "")}`,
    ...(p.url ? [`URL:${p.url}`] : []),
    ...(p.location ? [`ADR;TYPE=WORK:;;${esc(p.location)};;;;`] : []),
    "END:VCARD",
  ];
  return lines.join("\r\n") + "\r\n";
}

export function vcardHref(p: VCardPerson): string {
  return `data:text/vcard;charset=utf-8,${encodeURIComponent(buildVCard(p))}`;
}
