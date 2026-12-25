import type { Resume } from "../types/resume";
import { whatsappHref } from "../lib/whatsapp";

const PHONE = "+91 78128 56527";

/**
 * Single source of truth for the portfolio's content.
 *
 * Sourced from Karthikeyan Subramanian's resume. Annotating the export as
 * `Resume` checks the object against the contract (a typo or missing field
 * fails the build instead of shipping silently) while keeping optional fields
 * like `featured`, `links` and `note` accessible to the components.
 */
export const resume: Resume = {
  profile: {
    name: "Karthikeyan Subramanian",
    title: "Product / Full-Stack Engineer",
    tagline:
      "I take ambiguous problems from spec to deploy across a React + TypeScript SPA and a Ruby on Rails API — spec-driven, test-first, and AI-augmented.",
    location: "Coimbatore, Tamil Nadu, India",
    timezone: "Asia/Kolkata",
    availability: "Open to product & full-stack roles",
    siteUrl: "https://karthik1210100.github.io/portfolio_2026/",
    email: "kkarthik1542734@gmail.com",
    phone: PHONE,
    resumeFileName: "Karthikeyan-Subramanian-Resume.pdf",
    resumeFullFileName: "Karthikeyan-Subramanian-Resume-Full.pdf",
    summary:
      "Product engineer with 3+ years of full-stack experience shipping production features end-to-end on a live, real-money marketplace. I take ambiguous problems from specification to deployment across a React + TypeScript SPA and a Ruby on Rails API, and I build standalone services in Bun + Hono + TypeScript. I work spec-first (OpenSpec propose → review → apply) and test-first (TDD), use AI coding agents and curated skills to move faster without lowering the bar, and stay security- and blast-radius conscious in a system that funds and releases real money through milestone escrow.",
    highlights: [
      { value: "3+ yrs", label: "Full-stack experience" },
      { value: "Real-money", label: "Escrow marketplace" },
      { value: "Spec + TDD", label: "Delivery workflow" },
      { value: "End-to-end", label: "Feature ownership" },
    ],
    socials: [
      {
        label: "GitHub",
        href: "https://github.com/karthik1210100",
        icon: "github",
        handle: "karthik1210100",
      },
      {
        label: "LinkedIn",
        href: "https://linkedin.com/in/karthik-webdev",
        icon: "linkedin",
        handle: "karthik-webdev",
      },
      {
        label: "Email",
        href: "mailto:kkarthik1542734@gmail.com",
        icon: "mail",
        handle: "kkarthik1542734@gmail.com",
      },
      {
        label: "Phone",
        href: "tel:+917812856527",
        icon: "phone",
        handle: PHONE,
      },
      {
        label: "WhatsApp",
        href: whatsappHref(PHONE, "Hi Karthikeyan, I found your portfolio and would like to talk."),
        icon: "whatsapp",
        handle: PHONE,
      },
    ],
  },

  principles: [
    {
      title: "Spec-driven",
      icon: "spec",
      description:
        "Non-trivial work starts as an OpenSpec change (propose → review → apply) so intent is reviewed and agreed before any implementation — cutting rework and scope drift.",
    },
    {
      title: "Test-first",
      icon: "test",
      description:
        "I write the failing test, prove it red and explain why, then implement — which keeps regressions out of a large codebase with no green baseline.",
    },
    {
      title: "AI-augmented, standards-held",
      icon: "ai",
      description:
        "I use coding agents and curated skills to raise delivery speed while enforcing consistent coding standards and review discipline — not to skip them.",
    },
    {
      title: "Blast-radius discipline",
      icon: "blast-radius",
      description:
        "I name which environment and which database a change touches before running it — essential in a system that debits real cards.",
    },
    {
      title: "Security by default",
      icon: "security",
      description:
        "Close IDORs, replace permanent asset URLs with short-lived signed ones, and scope sensitive file access to authorized participants.",
    },
  ],

  skills: [
    {
      category: "Languages",
      items: ["TypeScript", "Ruby", "JavaScript", "Python", "SQL", "HTML5", "CSS3"],
    },
    {
      category: "Backend",
      items: [
        "Ruby on Rails",
        "Bun",
        "Hono",
        "Node.js",
        "REST APIs",
        "Microservices",
        "Action Cable / WebSockets",
        "Sidekiq & scheduled jobs",
        "Django",
      ],
    },
    {
      category: "Frontend",
      items: [
        "React.js",
        "TypeScript",
        "Material UI",
        "react-native-web",
        "Tailwind CSS",
        "Bootstrap",
      ],
    },
    {
      category: "Databases & Background Jobs",
      items: ["PostgreSQL", "MySQL", "Redis", "Sidekiq", "Sidekiq Scheduler"],
    },
    {
      category: "Testing & Quality",
      items: [
        "Test-Driven Development",
        "Automated / integration testing",
        "RSpec",
        "Jest",
        "Bun test",
        "Structure-check gates",
        "Postman",
      ],
    },
    {
      category: "Engineering Practice",
      items: [
        "OpenSpec (spec-driven development)",
        "TDD",
        "AI-augmented development",
        "Agentic coding",
        "Reusable skills",
        "Code review",
        "CI gating",
      ],
    },
    {
      category: "Auth & Security",
      items: [
        "JWT",
        "Pundit",
        "CanCanCan",
        "IDOR remediation",
        "Signed / expiring URLs",
        "Participant-scoped authorization",
        "AI security scanning",
      ],
    },
    {
      category: "Cloud, Infra & CI/CD",
      items: [
        "AWS S3",
        "Active Storage",
        "Docker",
        "Docker Compose",
        "nginx",
        "Jenkins",
        "GitLab CI",
      ],
    },
    {
      category: "Payments & Monitoring",
      items: [
        "Cashfree (escrow / payouts / KYC)",
        "PostHog",
        "Prometheus",
        "Yabeda",
        "BugSnag",
      ],
    },
    {
      category: "Tooling",
      items: ["Git", "GitHub", "Bitbucket"],
    },
  ],

  experience: [
    {
      role: "Product Engineer (AI-driven)",
      organization: "Lingaasys Technology",
      start: "Oct 2025",
      end: "Present",
      summary:
        "Full feature ownership on a live, real-money design marketplace — from Postgres schema to React UI to deploy.",
      achievements: [
        "Build and own features end-to-end on Dezinersknot, a two-sided design marketplace with milestone-based escrow — spanning React/TypeScript UI, Rails API, Postgres schema, background jobs, tests and deploy.",
        "Designed and built a standalone Bun + Hono + TypeScript microservice (influencer platform) behind nginx that owns its own schema and forwards caller auth to Rails — a clean, well-bounded service boundary with no shared signing secret.",
        "Practice spec-driven development with OpenSpec and test-first TDD; added automated coverage with Bun test, Jest and RSpec plus a structure-check gate to keep the failing-set stable.",
        "Hardened security across the money paths: closed IDORs, replaced permanent Active Storage URLs with short-lived signed URLs, and moved chat attachments onto an authenticated, participant-scoped, revocable streaming endpoint.",
        "Built contract- and milestone-lifecycle notification and transactional-email workflows (in-app + email) with environment-configurable timers and per-milestone reminder gating.",
        "Work on real-money payment flows with Cashfree (order funding, escrow, KYC-verified payouts) and application monitoring with Yabeda and Prometheus, applying conservative, lock-guarded patterns around payouts.",
        "Operate in an AI-augmented workflow — coding agents, reusable skills and AI security scanners — to compress delivery time while holding coding standards and review quality.",
      ],
      stack: [
        "React",
        "TypeScript",
        "Ruby on Rails",
        "Bun",
        "Hono",
        "PostgreSQL",
        "Sidekiq",
        "Cashfree",
      ],
      workflow: [
        { label: "Feature ownership", icon: "feature", note: "React UI, Rails API, Postgres schema, background jobs, tests and deploy: I own a feature the whole way." },
        { label: "Service design", icon: "service", note: "A standalone Bun + Hono service behind nginx that owns its schema and forwards caller auth to Rails." },
        { label: "Spec-driven", icon: "spec", note: "Non-trivial work starts as an OpenSpec change: propose, review, then apply." },
        { label: "Test-first", icon: "test", note: "The failing test comes first, across Bun test, Jest and RSpec, plus a structure-check gate." },
        { label: "Security hardening", icon: "security", note: "Closed IDORs, moved to short-lived signed URLs, and scoped chat attachments to their participants." },
        { label: "Notifications", icon: "notify", note: "Contract and milestone updates in-app and by email, with timers set per environment." },
        { label: "Escrow payments", icon: "payments", note: "Order funding, escrow and KYC-verified payouts with Cashfree, behind conservative locks." },
        { label: "AI-augmented", icon: "ai", note: "Coding agents, reusable skills and AI security scanners, held to the same review bar." },
      ],
    },
    {
      role: "Web Developer / Developer Trainee",
      organization: "Mallow Technologies Pvt. Ltd.",
      start: "May 2023",
      end: "May 2025",
      summary:
        "Two years building and maintaining production Rails + React features, with a focus on real-time and performance.",
      achievements: [
        "Progressed from Developer Trainee to Web Developer on full-stack applications built with Ruby on Rails, React and PostgreSQL.",
        "Developed and maintained REST API functionality and frontend features for production web applications.",
        "Implemented real-time communication using Action Cable, WebSockets and Faye, including a training chat application.",
        "Worked on database query optimization and frontend responsiveness to improve application performance.",
        "Used BugSnag for error monitoring and collaborated through Git, Bitbucket and team development workflows.",
      ],
      stack: ["Ruby on Rails", "React", "PostgreSQL", "Action Cable", "BugSnag"],
      illustration: ["Real-time chat", "REST APIs", "Query tuning"],
    },
  ],

  projects: [
    {
      name: "Dezinersknot — Design-Services Marketplace with Milestone Escrow",
      featured: true,
      category: "Marketplace · Rails + React",
      description:
        "Full-stack marketplace connecting clients and freelance designers through postings, proposals, negotiations, milestone-based contracts funded into escrow, real-time messaging and dispute workflows — plus a standalone influencer microservice.",
      tech: [
        "React",
        "TypeScript",
        "Material UI",
        "Ruby on Rails",
        "Bun",
        "Hono",
        "PostgreSQL",
        "Action Cable",
        "Sidekiq",
        "Redis",
        "AWS S3",
        "Docker",
        "Jenkins",
        "Cashfree",
      ],
      links: [{ label: "dk.life", href: "https://dk.life/" }],
      ecosystem: {
        hub: "Dezinersknot",
        nodes: [
          { label: "Postings", icon: "posting", note: "Clients post design work; freelance designers find it." },
          { label: "Proposals", icon: "proposal", note: "Designers send proposals and both sides negotiate the terms." },
          { label: "Escrow", icon: "escrow", note: "Each contract is split into milestones, funded into escrow and paid out through Cashfree." },
          { label: "Messaging", icon: "messaging", note: "Real-time chat over Action Cable, with attachments only the participants can open." },
          { label: "Disputes", icon: "dispute", note: "Dispute workflows for when a milestone does not go to plan." },
        ],
      },
    },
    {
      name: "Influencer Platform Microservice",
      category: "Microservice · Bun + Hono",
      description:
        "Separate Bun + Hono + TypeScript service with its own Postgres schema, reached through nginx, forwarding caller tokens to Rails for auth — built spec-first (OpenSpec) and test-first, with onboarding, portfolio and verification flows.",
      tech: ["Bun", "Hono", "TypeScript", "PostgreSQL", "nginx", "OpenSpec", "Bun test"],
      flow: ["nginx", "Bun + Hono service", "Its own Postgres schema"],
    },
    {
      name: "Senior Living Management System",
      category: "Care platform · Rails + React",
      description:
        "Contributed to a full-stack senior-living platform with real-time features, database query optimization, error monitoring and digital-signage functionality.",
      tech: ["Ruby on Rails", "React", "PostgreSQL", "WebSockets"],
      flow: ["PostgreSQL", "Rails + WebSockets", "React UI and signage"],
      links: [
        { label: "continYoucare.com", href: "https://continyoucare.com" },
        { label: "intelligotek.com", href: "https://intelligotek.com" },
      ],
    },
    {
      name: "ship-loop",
      kind: "oss",
      category: "Agent skills · 12 skills",
      description:
        "Twelve one-job agent skills that take a web app from idea to production: spec, plan review, test matrix, red-green build, diff review, browser QA, deploy gates, ship, incident RCA, weekly retro and guardrails.",
      tech: ["Claude Code", "Agent skills", "Bun", "TypeScript"],
      install: "npx skills add https://github.com/karthik1210100/ship-loop",
      links: [{ label: "GitHub", href: "https://github.com/karthik1210100/ship-loop" }],
    },
    {
      name: "web-app-engineering",
      kind: "oss",
      category: "Agent skill · Bun + React",
      description:
        "An agent skill that builds Bun + React web apps like a senior engineer: scenario matrix, OWASP threat model, test-first slices, measured performance, evidence before done.",
      tech: ["Claude Code plugin", "Bun", "React", "OWASP"],
      install: "/plugin install web-app-engineering --marketplace karthik1210100/web-app-engineering",
      links: [{ label: "GitHub", href: "https://github.com/karthik1210100/web-app-engineering" }],
    },
    {
      name: "diagram-conformance-gates",
      kind: "oss",
      category: "Agent skill + CI gate",
      description:
        "Spec-driven development where the diagrams are the spec: an agent skill and a CI gate that fails when code drifts from Mermaid, C4 or PlantUML diagrams.",
      tech: ["Claude Code plugin", "Mermaid", "C4", "CI"],
      install: "/plugin install diagram-conformance-gates --marketplace karthik1210100/diagram-conformance-gates",
      links: [{ label: "GitHub", href: "https://github.com/karthik1210100/diagram-conformance-gates" }],
    },
    {
      name: "Resume Injection Guard",
      kind: "lab",
      repo: "resume-injection-guard",
      category: "Prompt-injection defence",
      description:
        "An AI resume screener that stays safe when the resume is the attack. Text a person cannot see is removed before the model reads it, every tool call is checked against fixed rules, and emails and decisions wait for a person.",
      result: "Hidden fake experience fooled Claude Haiku in 21 of 24 tries with no guard and none with it; faint grey print still got through.",
      tech: ["TypeScript", "Bun", "PDF.js", "Zod", "Claude Haiku"],
      links: [
        { label: "Live demo", href: "https://karthik1210100.github.io/resume-injection-guard/" },
        { label: "GitHub", href: "https://github.com/karthik1210100/resume-injection-guard" },
      ],
    },
    {
      name: "Claims Desk Agents",
      kind: "lab",
      repo: "claims-desk-agents",
      category: "Multi-agent orchestration",
      description:
        "Four agents work a car insurance claim inside a hard cost ceiling. Code takes the decision, every step is stored and replays, and a person approves one exact draft before any payment.",
      result: "90 of 90 claims right, but one prompt got 89 of 90 for less: the four agents were not worth it.",
      tech: ["TypeScript", "Bun", "PostgreSQL", "OpenTelemetry", "Claude Haiku"],
      links: [
        { label: "Live demo", href: "https://karthik1210100.github.io/claims-desk-agents/" },
        { label: "GitHub", href: "https://github.com/karthik1210100/claims-desk-agents" },
      ],
    },
    {
      name: "Support Answer Cache",
      kind: "lab",
      repo: "support-answer-cache",
      category: "LLM caching",
      description:
        "A cache for an AI support assistant that reuses an answer only when it was made from public text, so one customer is never sent another customer's data. Tested on 1,000 real questions.",
      result: "Monthly bill $249 → $207, but 1.2% of reused answers were wrong, over its own 1% mark.",
      tech: ["TypeScript", "Bun", "Redis", "Embeddings", "Claude Haiku"],
      links: [
        { label: "Live demo", href: "https://karthik1210100.github.io/support-answer-cache/" },
        { label: "GitHub", href: "https://github.com/karthik1210100/support-answer-cache" },
      ],
    },
    {
      name: "Receipt Extraction LoRA",
      kind: "lab",
      repo: "receipt-extraction-lora",
      category: "Fine-tuning",
      description:
        "A 0.8B model tuned with LoRA on a 6 GB laptop GPU to read receipts into strict JSON, against Claude Haiku and Sonnet given only a prompt, on 200 held-out real receipts.",
      result: "Kept the schema every time, but 84.2% of line items right against Sonnet's 91.9%: the prompt ships.",
      tech: ["Python", "PyTorch", "PEFT / LoRA", "Qwen3.5", "Claude"],
      links: [
        { label: "Live demo", href: "https://karthik1210100.github.io/receipt-extraction-lora/" },
        { label: "GitHub", href: "https://github.com/karthik1210100/receipt-extraction-lora" },
      ],
    },
    {
      name: "Field Manual RAG",
      kind: "lab",
      repo: "field-manual-rag",
      category: "Multimodal RAG",
      description:
        "Answers a technician's questions from 1,370 manual pages, photos and support calls, and marks the spot on the page it read. Tests reading page images against captioning every picture first.",
      result: "Captions won on chart questions, 12 to 9, and 3 of 5 pass marks failed.",
      tech: ["TypeScript", "Bun", "ColModernVBERT", "SigLIP 2", "Whisper", "Claude Haiku"],
      links: [
        { label: "Live demo", href: "https://karthik1210100.github.io/field-manual-rag/" },
        { label: "GitHub", href: "https://github.com/karthik1210100/field-manual-rag" },
      ],
    },
  ],

  education: [
    {
      degree: "Bachelor of Engineering (B.E.) — Civil Engineering",
      institution: "Tamilnadu College of Engineering, Coimbatore",
      year: "April 2019",
    },
  ],

  certifications: [
    {
      title: "Understanding TypeScript",
      issuer: "Udemy",
      year: "2026",
      note: "22.5-hour course by Maximilian Schwarzmüller. Completed on my employer's Udemy account, so the certificate shows the account's name.",
      href: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-8975733c-f7c5-4c66-86ab-078ad1ea9e7c.pdf",
    },
    {
      title: "Frontend Developer Certification",
      issuer: "Cispro Institute, Coimbatore",
      year: "2025",
    },
    {
      title: "Full Stack Developer Certification",
      issuer: "Livewire Institute, Karur",
      year: "2022",
      note: "Training included Django, MySQL, and a course-management application project.",
    },
  ],

  toolkit: [
    {
      name: "Claude Code + curated skills",
      kind: "workflow",
      description:
        "Agentic coding as the daily driver, steered by reusable skills (spec, plan, test-first build, review, QA) instead of one-off prompts.",
    },
    {
      name: "MCP in the loop",
      kind: "mcp",
      description:
        "Model Context Protocol servers give the agent real tools: a browser (Claude in Chrome) to click through the actual UI, plus docs and artifact servers for specs and reviews.",
    },
    {
      name: "Claude Code plugins",
      kind: "plugin",
      description:
        "Published plugin marketplaces: a whole engineering workflow installs with one /plugin command and versions like code.",
      href: "https://github.com/karthik1210100",
    },
    {
      name: "Guardrail hooks",
      kind: "guardrail",
      description:
        "A PreToolUse hook keeps production databases read-only and asks a human before deploy pushes, secret edits or wipes.",
      href: "https://github.com/karthik1210100/ship-loop",
    },
    {
      name: "Blind triage",
      kind: "workflow",
      description:
        "Every bug goes to three independent read-only agents; only the root cause whose evidence holds up gets fixed, starting from a failing test.",
    },
    {
      name: "AI security scanning",
      kind: "guardrail",
      description:
        "Agent-driven security review on every change that touches auth, money or file access, on top of human review.",
    },
  ],

  assistant: {
    suggestions: [
      "What's your tech stack?",
      "Are you open to full-time roles?",
      "What have you built with AI agents?",
      "How do you work?",
    ],
  },
};
