import type { Resume } from "@/types/resume";
import { whatsappHref } from "@/lib/whatsapp";

/**
 * A small, local portfolio assistant. It answers by matching the question to a
 * topic and composing the answer from the typed résumé data: no model, no
 * network, no API key in the bundle, and it never invents facts. When no topic
 * matches it says so and offers a way to reach the owner instead.
 */
export type Topic =
  | "greeting"
  | "availability"
  | "stack"
  | "experience"
  | "projects"
  | "ai"
  | "contact"
  | "location"
  | "education"
  | "approach"
  | "fallback";

export interface AssistantLink {
  readonly label: string;
  readonly href: string;
}

export interface AssistantReply {
  readonly topic: Topic;
  readonly text: string;
  readonly links: readonly AssistantLink[];
}

type Answerable = Exclude<Topic, "greeting" | "fallback">;

// Phrases match as substrings; short words match whole words; longer words match as prefixes ("plugin" → "plugins").
const TOPICS: ReadonlyArray<{ topic: Answerable; words: readonly string[] }> = [
  { topic: "availability", words: ["available", "availability", "hire", "hiring", "open to", "full-time", "full time", "role", "job", "notice period", "freelance", "contract", "opportunit", "joining"] },
  { topic: "ai", words: ["ai", "agent", "plugin", "mcp", "claude", "llm", "open source", "open-source", "automation", "copilot", "prompt"] },
  { topic: "stack", words: ["stack", "tech", "technolog", "skill", "language", "framework", "tools", "react", "rails", "typescript", "ruby", "bun", "database", "postgres"] },
  { topic: "experience", words: ["experience", "years", "worked", "career", "company", "companies", "current", "employer", "background", "history"] },
  { topic: "projects", words: ["project", "built", "portfolio", "product", "marketplace", "dezinersknot", "shipped", "case study"] },
  { topic: "contact", words: ["contact", "email", "mail", "phone", "whatsapp", "call", "reach", "linkedin", "github", "connect"] },
  { topic: "location", words: ["where", "based", "location", "city", "country", "timezone", "time zone", "india", "relocat"] },
  { topic: "education", words: ["education", "degree", "college", "university", "studied", "certification", "certificate", "course"] },
  { topic: "approach", words: ["approach", "process", "how do you work", "how you work", "workflow", "tdd", "test", "spec", "quality", "method", "practice", "principle"] },
];

const GREETING = /^(hi|hello|hey|yo|namaste|vanakkam|good (morning|afternoon|evening))\b/;

function score(text: string, words: readonly string[]): number {
  let n = 0;
  for (const w of words) {
    if (w.includes(" ") || w.includes("-")) {
      if (text.includes(w)) n += 2;
    } else if (new RegExp(w.length <= 3 ? `\\b${w}\\b` : `\\b${w}`).test(text)) {
      n += 1;
    }
  }
  return n;
}

export function classify(question: string): Topic {
  const text = question.toLowerCase().replace(/[^\p{L}\p{N}\s+#.-]/gu, " ").replace(/\s+/g, " ").trim();
  if (!text) return "greeting";
  let best: Topic = "fallback";
  let bestScore = 0;
  for (const { topic, words } of TOPICS) {
    const s = score(text, words);
    if (s > bestScore) [best, bestScore] = [topic, s];
  }
  if (best === "fallback" && GREETING.test(text)) return "greeting";
  return best;
}

function contactLinks(r: Resume): AssistantLink[] {
  const { profile } = r;
  return [
    { label: "WhatsApp", href: whatsappHref(profile.phone, `Hi ${profile.name.split(" ")[0]}, I found your portfolio and would like to talk.`) },
    { label: "Email", href: `mailto:${profile.email}` },
  ];
}

function list(items: readonly string[], max: number): string {
  const shown = items.slice(0, max);
  return shown.join(", ") + (items.length > max ? ", …" : "");
}

export function askAssistant(question: string, r: Resume): AssistantReply {
  const { profile } = r;
  const first = profile.name.split(" ")[0];
  const topic = classify(question);

  switch (topic) {
    case "greeting":
      return {
        topic,
        text: `Hi! I answer questions about ${first} using only what is on this site. Try the stack, experience, projects, AI work or availability.`,
        links: [],
      };

    case "availability":
      return {
        topic,
        text: `${profile.availability}. ${first} is based in ${profile.location} (${profile.timezone}). The quickest way to start a conversation is WhatsApp or email.`,
        links: contactLinks(r),
      };

    case "stack": {
      const groups = r.skills.slice(0, 4).map((g) => `${g.category}: ${list(g.items, 6)}`);
      return { topic, text: `Core stack. ${groups.join(". ")}.`, links: [{ label: "Tech matrix", href: "#skills" }] };
    }

    case "experience": {
      const years = profile.highlights.find((h) => /experience/i.test(h.label))?.value ?? "";
      const [now, ...before] = r.experience;
      const current = now ? `Now: ${now.role} at ${now.organization} (${now.start} – ${now.end}). ${now.summary ?? ""}` : "";
      const earlier = before.map((e) => `${e.role} at ${e.organization} (${e.start} – ${e.end})`).join("; ");
      return {
        topic,
        text: `${years ? `${years} of full-stack experience. ` : ""}${current}${earlier ? ` Before that: ${earlier}.` : ""}`.trim(),
        links: [{ label: "Experience", href: "#experience" }],
      };
    }

    case "projects": {
      const product = r.projects.filter((p) => (p.kind ?? "product") === "product").map((p) => `${p.name.split(" — ")[0]}: ${p.description.split(". ")[0]}`);
      const lab = r.projects.filter((p) => p.kind === "lab").map((p) => p.name);
      return {
        topic,
        text: `Selected work. ${product.join(" · ")}.${lab.length ? ` Also ${lab.length} measured AI builds, each with a live demo: ${lab.join(", ")}.` : ""}`,
        links: [{ label: "Selected work", href: "#projects" }],
      };
    }

    case "ai": {
      const oss = r.projects.filter((p) => p.kind === "oss");
      const mcp = r.toolkit.find((t) => t.kind === "mcp");
      return {
        topic,
        text: `${first} builds with AI agents every day and publishes the skills as open source: ${oss.map((p) => p.name).join(", ")}, each installable with one command.${mcp ? ` ${mcp.name}: ${mcp.description}` : ""}`,
        links: [{ label: "AI toolkit", href: "#toolkit" }, ...oss.slice(0, 1).map((p) => ({ label: p.name, href: p.links?.[0]?.href ?? "#toolkit" }))],
      };
    }

    case "contact":
      return {
        topic,
        text: `Email ${profile.email}, phone or WhatsApp ${profile.phone}. LinkedIn and GitHub are linked at the bottom of the page.`,
        links: contactLinks(r),
      };

    case "location":
      return { topic, text: `${first} is based in ${profile.location}, time zone ${profile.timezone}. ${profile.availability}.`, links: contactLinks(r) };

    case "education": {
      const edu = r.education.map((e) => `${e.degree}, ${e.institution} (${e.year})`).join("; ");
      const certs = r.certifications.map((c) => `${c.title}, ${c.issuer} (${c.year})`).join("; ");
      return { topic, text: `${edu}. Certifications: ${certs}.`, links: [{ label: "Education", href: "#education" }] };
    }

    case "approach": {
      const steps = r.principles.slice(0, 4).map((p) => `${p.title}: ${p.description.split(" — ")[0].split(". ")[0]}`);
      return { topic, text: `${steps.join(". ")}.`, links: [{ label: "How I engineer", href: "#approach" }] };
    }

    case "fallback":
    default:
      return {
        topic: "fallback",
        text: `I only answer from this site's content, and it doesn't cover that. Ask about the stack, experience, projects, AI work or availability, or ask ${first} directly.`,
        links: contactLinks(r),
      };
  }
}
