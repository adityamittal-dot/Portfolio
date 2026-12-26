// Every fact the page shows lives here, so the run header, each suite, and
// the command console count and quote the same source. Nothing in this file
// is decorative: if it isn't true, it doesn't go in.

export type Status = "passed" | "running" | "failed";

export interface HeadlineAssertion {
  /** Rendered at livery scale; kept short so it never wraps. */
  numeral: string;
  /** Screen-reader phrasing of the numeral. */
  numeralLabel: string;
  claim: string;
  source: string;
  /** In-page anchor to where the evidence is shown in full. */
  evidence: string;
}

export const HEADLINE_ASSERTIONS: HeadlineAssertion[] = [
  {
    numeral: "8",
    numeralLabel: "8",
    claim: "Platforms that can now send SMS and WhatsApp through SpringEdge, from WooCommerce to Tally.",
    source: "SpringEdge, current internship",
    evidence: "#springedge",
  },
  {
    numeral: "0",
    numeralLabel: "0",
    claim: "False alarms in 600,000 healthy test requests from a circuit breaker that watches answer quality, not HTTP errors.",
    source: "LLM Gateway, 2026",
    evidence: "#llm-gateway",
  },
  {
    numeral: "96→2",
    numeralLabel: "96 to 2",
    claim: "Sequential API calls collapsed into batched queries on a 96-sample analysis page.",
    source: "Basepair internship, 2026",
    evidence: "#trace",
  },
];

export interface Project {
  id: string;
  title: string;
  summary: string;
  steps: string[];
  tags: string[];
  area: string;
  dates: string;
  href: string;
  /** Projects without a screenshot supply their own figure in WorkSuite. */
  image?: string;
  imageAlt?: string;
  /** "contain" for screenshots whose shape isn't 16:10, so nothing is cropped away. */
  imageFit?: "cover" | "contain";
  live: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: "llm-gateway",
    title: "LLM Gateway",
    summary:
      "One API in front of several LLM providers, with a circuit breaker that notices when a provider starts giving worse answers with 200 OK.",
    steps: [
      "Moves traffic to a backup when answer quality drops, then sends a few test requests back until the provider recovers",
      "Caught every injected quality fault at full severity, a model quantization swap within 6 requests",
      "Adds 1.3 ms at the median and 2.1 ms at p99 to an unloaded request",
      "Local build with 94 tests; the AWS deploy is the next step",
    ],
    tags: ["Python", "FastAPI", "Redis", "PostgreSQL", "OpenTelemetry"],
    area: "AI infrastructure",
    dates: "Oct 2026",
    href: "https://github.com/adityamittal-dot/llm-gateway",
    live: false,
  },
  {
    id: "leadarrives",
    title: "LeadArrives",
    summary:
      "Sends a test lead through a client's website form every day, follows it to the inbox, and says where it got lost.",
    steps: [
      "Reports each stop separately: page, form, email, automation, arrival",
      "Tests a failed form a second time before it alerts anyone",
      "Checks any public form for free, without an account and without submitting it",
      "Runs on Cloudflare Workers, with real browsers filling the forms",
    ],
    tags: ["React", "TypeScript", "Cloudflare Workers", "D1", "p5.js"],
    area: "SaaS for web agencies",
    dates: "Dec 2026",
    href: "https://leadarrives.pages.dev",
    image: "/work/leadarrives.webp",
    imageAlt: "LeadArrives landing page: a marble run showing the stops a test lead passes through",
    live: true,
  },
  {
    id: "canopy",
    title: "Canopy",
    summary: "Paste in a GitHub repo and get an explorable map of its architecture.",
    steps: [
      "Maps a repository into modules, files, classes and functions",
      "Shows each function's source alongside its callers and callees",
      "Parses 10 languages in one pass with tree-sitter",
      "Grounds the optional AI chat strictly in that repo's own call graph",
    ],
    tags: ["Python", "Django", "tree-sitter", "Gemini API"],
    area: "Dev tooling, AI",
    dates: "Aug – Sep 2026",
    href: "https://canopy-v7hb.onrender.com/analyze/",
    image: "/work/canopy.webp",
    imageAlt: "Canopy landing page: read the structure before you read the code",
    live: true,
  },
  {
    id: "medvault",
    title: "MedVault",
    summary: "A personal health vault that reads your lab reports back to you in plain language.",
    steps: [
      "Explains an uploaded lab-report PDF in plain language",
      "Answers follow-up questions and keeps private notes",
      "Runs Gemini behind a hard-coded JSON schema with explicit anti-diagnosis constraints",
      "Isolates every user's rows behind JWT auth in Django REST Framework",
    ],
    tags: ["Django", "PostgreSQL", "Gemini API", "React", "TypeScript"],
    area: "AI, health-tech",
    dates: "Feb – Aug 2026",
    href: "https://medvault-xor.vercel.app",
    image: "/work/medvault.webp",
    imageAlt: "MedVault dashboard showing lab report, analysis and note counts",
    imageFit: "contain",
    live: true,
  },
  {
    id: "pacemark",
    title: "Pacemark",
    summary: "A highlighter that moves through PDFs, Word documents and webpages at the reading speed you choose.",
    steps: [
      "Paces a word highlight from 60 to 1000 WPM, with longer holds at commas and full stops",
      "Reads multi-column PDFs column by column and skips running headers and page numbers",
      "Installs as an offline PWA; documents never leave the browser",
      "Ships a Chrome extension that highlights any article in place, released by GitHub Actions",
    ],
    tags: ["JavaScript", "pdf.js", "PWA", "Chrome Extension"],
    area: "Reading tools",
    dates: "Oct 2026",
    href: "https://adityamittal-dot.github.io/pacemark/",
    image: "/work/pacemark.webp",
    imageAlt: "Pacemark highlighting a word in a two-column PDF at 280 WPM",
    live: true,
  },
  {
    id: "nexdev",
    title: "NexDev",
    summary: "A course-selling platform with a RESTful Node and Express backend and a React frontend.",
    steps: [
      "Role-based JWT auth for admin and user roles",
      "Course creation and a working purchase flow",
      "Validates every request with Zod and hashes passwords with bcrypt",
      "Containerized with Docker and deployed on Vercel",
    ],
    tags: ["Node.js", "Express", "MongoDB", "Docker"],
    area: "Full stack",
    dates: "Apr – May 2026",
    href: "https://nex-m7gjfpkrv-adityamittal-dots-projects.vercel.app",
    image: "/work/nexdev.webp",
    imageAlt: "NexDev Academy landing page with course stats",
    live: true,
  },
];

export interface Role {
  id: string;
  company: string;
  role: string;
  location?: string;
  industry: string;
  dates: string;
  status: Status;
  stat: string | null;
  description: string;
  /** Written as: what changed, how much, and how it was done. */
  steps: string[];
  links?: { label: string; href: string }[];
}

export const ROLES: Role[] = [
  {
    id: "springedge",
    company: "SpringEdge",
    role: "Trainee Software Engineer (Intern)",
    industry: "SMS and WhatsApp business messaging",
    dates: "Oct 2026 – now",
    status: "running",
    stat: "8 platforms, 5 SDKs",
    description:
      "I build the integrations that let businesses send SMS and WhatsApp messages from the software they already use.",
    steps: [
      "Took SpringEdge messaging to 8 platforms (WooCommerce, Magento 2, PrestaShop, ERPNext, Vtiger, Tally and BUSY, n8n and Chrome) by building each integration on that platform's own hooks, queues and settings screens.",
      "Released official SDKs for Java, Python, PHP, Laravel and Node.js, four of them on Maven Central, PyPI and Packagist, by testing them against shared cases and a mock API server.",
      "Limited WooCommerce to one message per order event, even after a timeout, by giving WhatsApp sends an idempotency key and never resending when the answer was lost.",
      "Repaired the SpringEdge gateway in the open-source WP SMS plugin, merged upstream with 28 new tests, by moving it from an old HTTP endpoint to the current API over HTTPS.",
    ],
    links: [
      { label: "GitHub organisation", href: "https://github.com/spring-edge" },
      { label: "WordPress.org plugin", href: "https://wordpress.org/plugins/springedge-sms/" },
      { label: "Chrome extension", href: "https://chromewebstore.google.com/detail/kkocbflcbijpdgophmbopianlpbcfhbh" },
      { label: "n8n node", href: "https://n8n.io/integrations/spring-edge/" },
      { label: "WP SMS pull request", href: "https://github.com/wp-sms/wp-sms/pull/674" },
    ],
  },
  {
    id: "basepair",
    company: "Basepair",
    role: "SDET Intern",
    location: "Remote",
    industry: "Genomics and bioinformatics SaaS",
    dates: "Jun – Aug 2026",
    status: "passed",
    stat: "89 PRs across 7 repos",
    description:
      "Genomic-analysis platform and lab-report products: started on test authoring, moved into backend ownership.",
    steps: [
      "Cut a 96-sample analysis page from 96 sequential API calls to 2 by batching the queries.",
      "Resolved 100+ BLOCKER/HIGH SonarQube findings across Django and React, and wrote the team's first engineering-standards doc.",
      "Fixed a QuickBooks OAuth token-refresh race in production with row-level database locks, and a load-balancer file bug with an S3 fallback.",
      "Built and migrated the Playwright E2E suite across 7 repositories.",
    ],
  },
  {
    id: "spelll",
    company: "Spelll Production",
    role: "Frontend Intern",
    location: "Remote",
    industry: "Client services",
    dates: "Jun – Jul 2024",
    status: "passed",
    stat: null,
    description: "Client marketing sites, from first prototype to production deploy.",
    steps: [
      "Built responsive, cross-browser sites in HTML5, SCSS and JavaScript to each client's requirements.",
      "Was the direct contact for clients on scope, revisions and delivery.",
    ],
  },
];

export interface LabItem {
  id: string;
  name: string;
  description: string;
  image?: string;
  /** Shown in the cover's place when there is no picture. */
  coverText?: string;
  href: string;
  linkLabel: string;
}

export const LAB: LabItem[] = [
  {
    id: "stack-animated",
    name: "Stack Animated",
    description:
      "A YouTube channel that animates how software works, such as Raft or docker run. Scripts, fact checks, narration, animation and upload run as one pipeline.",
    href: "https://www.youtube.com/@StackAnimated",
    linkLabel: "Watch",
    image: "/lab/stack-animated.webp",
  },
  {
    id: "lorevid",
    name: "lorevid",
    description:
      "The pipeline behind an anime theory channel: 245 videos and 345,000 views by December 2026. It voices, edits, renders and uploads on GitHub Actions.",
    href: "https://github.com/adityamittal-dot/lorevid",
    linkLabel: "Source",
    image: "/lab/lorevid.webp",
  },
  {
    id: "listenbrainz",
    name: "ListenBrainz patch",
    description:
      "Long player links returned a 502. I traced it to nginx sending the query string to uWSGI twice, past its 8 KB buffer. The fix is open and waiting for review.",
    href: "https://github.com/metabrainz/listenbrainz-server/pull/4157",
    linkLabel: "Pull request",
    coverText: "PR #4157",
  },
  {
    id: "flurr",
    name: "flurr",
    description: "A one-page shop window for a handmade crochet brand, with colours and textures cut from its own logo.",
    href: "https://flurr.pages.dev",
    linkLabel: "Visit",
    image: "/lab/flurr.webp",
  },
  {
    id: "salvo-oss",
    name: "salvo-oss",
    description: "Job discovery, fit-scoring and resume tailoring that runs without an account.",
    href: "https://github.com/adityamittal-dot/salvo-oss",
    linkLabel: "Source",
    image: "/lab/salvo-oss.webp",
  },
  {
    id: "dsa-sheet-cpp",
    name: "dsa-sheet-cpp",
    description: "A 291-problem, 12-week DSA tracker with curated resources and per-problem notes.",
    href: "https://github.com/adityamittal-dot/DSA-Sheet-Cpp",
    linkLabel: "Source",
    image: "/lab/dsa-sheet-cpp.webp",
  },
];

export interface FailedIdea {
  id: string;
  name: string;
  dates: string;
  /** What I believed would work. */
  bet: string;
  /** What actually happened, with the number if there is one. */
  outcome: string;
  lesson: string;
  href?: string;
}

export const FAILED_IDEAS: FailedIdea[] = [
  {
    id: "x-autopilot",
    name: "x-autopilot",
    dates: "Sep – Oct 2026",
    bet: "An X account could grow by itself on fact-checked posts about dev news and my own commits.",
    outcome:
      "It wrote and published on schedule for over three weeks. The 83 posts I have numbers for got 360 impressions and 1 comment between them.",
    lesson: "Automation solved posting, which was never the hard part. Nobody follows an account that doesn't talk to anyone.",
    href: "https://github.com/adityamittal-dot/x-autopilot",
  },
  {
    id: "chabi",
    name: "Chabi",
    dates: "Oct 2026",
    bet: "Property brokers lose buyers by replying late, so they would pay for a WhatsApp agent that answers in under a minute, in Hindi, English or Hinglish.",
    outcome:
      "The agent, 35 tests, a landing page and a sales playbook were ready. It never went live and never had a client.",
    lesson: "I finished the part I enjoy first. What was left was Meta's business verification and meeting brokers in person, and more code couldn't do either.",
  },
  {
    id: "ladderline",
    name: "Ladderline",
    dates: "Oct 2026",
    bet: "Small US trades miss calls while they're up a ladder. Text the caller back within seconds and let an AI receptionist book the job.",
    outcome: "Built and tested, never launched. No pilot customer.",
    lesson: "Selling into a market means its phone rules, carrier registration and time zone come too. I should have priced those in before writing the first webhook.",
  },
  {
    id: "leadsmith",
    name: "leadsmith",
    dates: "Nov 2026",
    bet: "Find well-reviewed businesses with a broken website, email each one a single honest note about it, and win freelance work.",
    outcome: "113 tests, and not one email sent. In a trial run, 1 business out of 14 was worth writing to.",
    lesson: "Fourteen businesses checked by hand would have told me that in an afternoon. Try the idea by hand before automating it.",
  },
  {
    id: "late-night-history",
    name: "Late Night History TV",
    dates: "Oct 2026",
    bet: "People fall asleep to calm history videos, so a pipeline could make a new three-hour one every night.",
    outcome: "I paused it before the first video went out. The picture search kept pulling in images that had nothing to do with the story.",
    lesson: "A pipeline that works for one minute of video doesn't simply stretch to three hours. Prove one finished piece before planning a daily schedule.",
    href: "https://github.com/adityamittal-dot/vidforge",
  },
  {
    id: "your-life-as",
    name: "\u201cYour Life as a\u2026\u201d",
    dates: "Sep 2026",
    bet: "Narrated days in the life of a samurai's wife or a pyramid builder, painted by AI, one video a day.",
    outcome: "I dropped the format after five days, when search data pointed to anime theory instead. That channel became lorevid.",
    lesson: "Check what people search for before building, not after. Keeping the engine separate from the subject is what made the switch cheap.",
    href: "https://github.com/adityamittal-dot/lorevid/tree/main/archive/history",
  },
];

/** Work that a skill can point to. Every id is an anchor on the page. */
export const PROOF_LABELS: Record<string, string> = {
  springedge: "SpringEdge",
  basepair: "Basepair",
  "llm-gateway": "LLM Gateway",
  leadarrives: "LeadArrives",
  canopy: "Canopy",
  medvault: "MedVault",
  pacemark: "Pacemark",
  nexdev: "NexDev",
  "stack-animated": "Stack Animated",
  lorevid: "lorevid",
};

/**
 * Skills against the work that proves them. A skill with no work to point to
 * goes in ALSO_USED instead of getting an invented link.
 */
export const STACK: { layer: string; rows: { skill: string; in: string[] }[] }[] = [
  {
    layer: "Frontend",
    rows: [
      { skill: "React", in: ["leadarrives", "medvault", "nexdev", "stack-animated"] },
      { skill: "TypeScript", in: ["springedge", "leadarrives", "medvault", "stack-animated"] },
      { skill: "JavaScript", in: ["springedge", "pacemark", "nexdev"] },
      { skill: "Chrome extensions", in: ["springedge", "pacemark"] },
    ],
  },
  {
    layer: "Backend",
    rows: [
      { skill: "Python", in: ["springedge", "llm-gateway", "canopy", "medvault", "lorevid"] },
      { skill: "Django", in: ["basepair", "canopy", "medvault"] },
      { skill: "FastAPI", in: ["llm-gateway"] },
      { skill: "Node.js, Express", in: ["springedge", "nexdev"] },
      { skill: "PHP", in: ["springedge"] },
      { skill: "Java", in: ["springedge"] },
    ],
  },
  {
    layer: "Data",
    rows: [
      { skill: "PostgreSQL", in: ["llm-gateway", "medvault", "canopy"] },
      { skill: "Redis", in: ["llm-gateway"] },
      { skill: "MongoDB", in: ["nexdev"] },
      { skill: "Cloudflare D1", in: ["leadarrives"] },
    ],
  },
  {
    layer: "AI",
    rows: [
      { skill: "Gemini API", in: ["medvault", "canopy"] },
      { skill: "LLM routing, evaluation", in: ["llm-gateway"] },
      { skill: "tree-sitter", in: ["canopy"] },
      { skill: "Text to speech (Kokoro)", in: ["stack-animated", "lorevid"] },
    ],
  },
  {
    layer: "Testing and infra",
    rows: [
      { skill: "Playwright, SonarQube", in: ["basepair"] },
      { skill: "Docker", in: ["springedge", "llm-gateway", "nexdev"] },
      { skill: "GitHub Actions", in: ["springedge", "pacemark", "lorevid", "stack-animated"] },
      { skill: "Cloudflare Workers", in: ["leadarrives"] },
      { skill: "OpenTelemetry", in: ["llm-gateway"] },
    ],
  },
];

/** Used in study or at work, with nothing public on this page to point to. */
export const ALSO_USED = [
  "C/C++", "SQL", "Next.js", "Tailwind CSS", "Temporal", "Sentry", "AWS (EC2, S3, Lambda, RDS)", "Kubernetes", "Terraform",
];

/** Everything the console's `test` command reports. */
export function runResults() {
  const suites: { name: string; cases: { name: string; status: Status }[] }[] = [
    { name: "experience", cases: ROLES.map((r) => ({ name: r.company, status: r.status })) },
    { name: "work", cases: PROJECTS.map((p) => ({ name: p.title, status: "passed" })) },
    { name: "failed-ideas", cases: FAILED_IDEAS.map((f) => ({ name: f.name, status: "failed" })) },
  ];
  const all = suites.flatMap((s) => s.cases);
  const count = (status: Status) => all.filter((c) => c.status === status).length;
  return { suites, total: all.length, passed: count("passed"), running: count("running"), failed: count("failed") };
}
