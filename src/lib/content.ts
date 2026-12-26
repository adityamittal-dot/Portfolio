// Every fact the page shows lives here, so the run header, each suite, and
// the command console count and quote the same source. Nothing in this file
// is decorative: if it isn't true, it doesn't go in.

export type Status = "passed" | "running" | "failed";

export interface HeadlineAssertion {
  /** Rendered at section size; kept short so it never wraps. */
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
    numeral: "11",
    numeralLabel: "11",
    claim: "Languages Canopy parses in one pass to map a repository down to its call graph.",
    source: "Canopy, 2026",
    evidence: "#canopy",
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
  image: string;
  imageAlt: string;
  /** "contain" for screenshots whose shape isn't 16:10, so nothing is cropped away. */
  imageFit?: "cover" | "contain";
}

export const PROJECTS: Project[] = [
  {
    id: "leadarrives",
    title: "LeadArrives",
    summary:
      "Sends a test lead through a client’s website form every day, follows it to the inbox, and says where it got lost.",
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
  },
  {
    id: "canopy",
    title: "Canopy",
    summary: "Paste in a GitHub repo and get an explorable map of its architecture.",
    steps: [
      "Maps a repository into modules, files, classes and functions",
      "Shows each function’s source alongside its callers and callees",
      "Parses 11 languages in one pass, ten of them with tree-sitter",
      "Grounds the optional AI chat strictly in that repo’s own call graph",
    ],
    tags: ["Python", "Django", "tree-sitter", "Gemini API"],
    area: "Dev tooling, AI",
    dates: "Aug – Sep 2026",
    href: "https://canopy-v7hb.onrender.com/analyze/",
    image: "/work/canopy.webp",
    imageAlt: "Canopy landing page: read the structure before you read the code",
  },
  {
    id: "medvault",
    title: "MedVault",
    summary: "A personal health vault that reads your lab reports back to you in plain language.",
    steps: [
      "Explains an uploaded lab-report PDF in plain language",
      "Answers follow-up questions and keeps private notes",
      "Runs Gemini behind a hard-coded JSON schema with explicit anti-diagnosis constraints",
      "Isolates every user’s rows behind JWT auth in Django REST Framework",
    ],
    tags: ["Django", "PostgreSQL", "Gemini API", "React", "TypeScript"],
    area: "AI, health-tech",
    dates: "Feb – Aug 2026",
    href: "https://medvault-xor.vercel.app",
    image: "/work/medvault.webp",
    imageAlt: "MedVault dashboard showing lab report, analysis and note counts",
    imageFit: "contain",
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
      "Took SpringEdge messaging to 8 platforms (WooCommerce, Magento 2, PrestaShop, ERPNext, Vtiger, Tally and BUSY, n8n and Chrome) by building each integration on that platform’s own hooks, queues and settings screens.",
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
      "Resolved 100+ BLOCKER/HIGH SonarQube findings across Django and React, and wrote the team’s first engineering-standards doc.",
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
      "Built responsive, cross-browser sites in HTML5, SCSS and JavaScript to each client’s requirements.",
      "Was the direct contact for clients on scope, revisions and delivery.",
    ],
  },
];

export interface LabItem {
  id: string;
  name: string;
  description: string;
  image: string;
  /** Left out when there is no page fit to send a visitor to. */
  href?: string;
}

export const LAB: LabItem[] = [
  {
    id: "lorevid",
    name: "lorevid",
    description:
      "The pipeline behind an anime theory channel: 245 videos and 345,000 views by December 2026. It voices, edits, renders and uploads on GitHub Actions.",
    href: "https://github.com/adityamittal-dot/lorevid",
    image: "/lab/lorevid.webp",
  },
  {
    id: "volley",
    name: "volley",
    description:
      "Finds startups that are hiring, works out who to write to, and sends each one a short, researched email. It ran on a GitHub Actions schedule, and 41 of the 323 companies it wrote to replied.",
    image: "/lab/volley.webp",
  },
  {
    id: "salvo-oss",
    name: "salvo-oss",
    description: "Job discovery, fit-scoring and resume tailoring that runs without an account.",
    href: "https://github.com/adityamittal-dot/salvo-oss",
    image: "/lab/salvo-oss.webp",
  },
  {
    id: "dsa-sheet-cpp",
    name: "dsa-sheet-cpp",
    description: "A 291-problem, 12-week DSA tracker with curated resources and per-problem notes.",
    href: "https://github.com/adityamittal-dot/DSA-Sheet-Cpp",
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
    lesson: "Automation solved posting, which was never the hard part. Nobody follows an account that doesn’t talk to anyone.",
    href: "https://github.com/adityamittal-dot/x-autopilot",
  },
  {
    id: "chabi",
    name: "Chabi",
    dates: "Oct 2026",
    bet: "Property brokers lose buyers by replying late, so they would pay for a WhatsApp agent that answers in under a minute, in Hindi, English or Hinglish.",
    outcome:
      "The agent, 35 tests, a landing page and a sales playbook were ready. It never went live and never had a client.",
    lesson: "I finished the part I enjoy first. What was left was Meta’s business verification and meeting brokers in person, and more code couldn’t do either.",
  },
  {
    id: "ladderline",
    name: "Ladderline",
    dates: "Oct 2026",
    bet: "Small US trades miss calls while they’re up a ladder. Text the caller back within seconds and let an AI receptionist book the job.",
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
    lesson: "A pipeline that works for one minute of video doesn’t simply stretch to three hours. Prove one finished piece before planning a daily schedule.",
    href: "https://github.com/adityamittal-dot/vidforge",
  },
  {
    id: "your-life-as",
    name: "\u201cYour Life as a\u2026\u201d",
    dates: "Sep 2026",
    bet: "Narrated days in the life of a samurai’s wife or a pyramid builder, painted by AI, one video a day.",
    outcome: "I dropped the format after five days, when search data pointed to anime theory instead. That channel became lorevid.",
    lesson: "Check what people search for before building, not after. Keeping the engine separate from the subject is what made the switch cheap.",
    href: "https://github.com/adityamittal-dot/lorevid/tree/main/archive/history",
  },
];

/** The columns of the coverage matrix: everything on this page that shows a skill in use. */
export const COVERAGE_COLUMNS: { id: string; label: string; anchor?: string }[] = [
  { id: "springedge", label: "SpringEdge" },
  { id: "leadarrives", label: "LeadArrives" },
  { id: "medvault", label: "MedVault" },
  { id: "canopy", label: "Canopy" },
  { id: "nexdev", label: "NexDev" },
  { id: "pacemark", label: "Pacemark" },
  { id: "portfolio", label: "This site", anchor: "top" },
  { id: "x-autopilot", label: "x-autopilot" },
  { id: "lorevid", label: "lorevid" },
];

export interface CoverageRow {
  skill: string;
  /** Column ids where this skill is actually in use, per the work described on this page. */
  in: string[];
}

/**
 * Skills against the work that proves them. Every mark traces back to a
 * project's own tags or description, or the experience entry, above. A skill
 * with no mark to give lives in TOOLBOX instead of getting an invented one.
 */
export const COVERAGE: { layer: string; rows: CoverageRow[] }[] = [
  {
    layer: "Frontend",
    rows: [
      { skill: "React", in: ["leadarrives", "medvault", "nexdev", "portfolio"] },
      { skill: "TypeScript", in: ["springedge", "leadarrives", "medvault", "portfolio"] },
      { skill: "Next.js", in: ["portfolio"] },
      { skill: "JavaScript", in: ["springedge", "nexdev", "pacemark", "x-autopilot"] },
      { skill: "HTML & CSS Modules", in: ["portfolio"] },
      { skill: "PWA, offline service worker", in: ["pacemark"] },
      { skill: "Chrome extension (MV3)", in: ["springedge", "pacemark"] },
    ],
  },
  {
    layer: "Backend",
    rows: [
      { skill: "Python", in: ["springedge", "medvault", "canopy", "lorevid"] },
      { skill: "Django", in: ["medvault", "canopy"] },
      { skill: "Django REST Framework", in: ["medvault"] },
      { skill: "Node.js", in: ["springedge", "nexdev", "x-autopilot"] },
      { skill: "Express", in: ["nexdev"] },
      { skill: "PHP, Java", in: ["springedge"] },
      { skill: "JWT auth", in: ["medvault", "nexdev"] },
    ],
  },
  {
    layer: "AI",
    rows: [
      { skill: "Gemini API", in: ["medvault", "canopy"] },
      { skill: "Schema-constrained output", in: ["medvault"] },
      { skill: "Grounded chat", in: ["canopy"] },
      { skill: "tree-sitter parsing", in: ["canopy"] },
      { skill: "Claude Code, headless", in: ["x-autopilot", "lorevid"] },
      { skill: "Text-to-speech (Kokoro)", in: ["lorevid"] },
      { skill: "AI image generation", in: ["lorevid"] },
    ],
  },
  {
    layer: "Data",
    rows: [
      { skill: "PostgreSQL", in: ["medvault"] },
      { skill: "MongoDB", in: ["nexdev"] },
      { skill: "Cloudflare D1", in: ["leadarrives"] },
    ],
  },
  {
    layer: "Infrastructure",
    rows: [
      { skill: "Docker", in: ["springedge", "nexdev"] },
      { skill: "Cloudflare Workers", in: ["leadarrives"] },
      { skill: "Vercel", in: ["medvault", "nexdev"] },
      { skill: "Static export + CDN", in: ["portfolio"] },
      { skill: "GitHub Actions pipelines", in: ["springedge", "pacemark", "x-autopilot", "lorevid"] },
      { skill: "ffmpeg video rendering", in: ["lorevid"] },
      { skill: "Third-party APIs (YouTube, Buffer)", in: ["x-autopilot", "lorevid"] },
    ],
  },
  {
    layer: "Quality",
    rows: [
      { skill: "Zod validation", in: ["nexdev"] },
      { skill: "WCAG AA, reduced motion", in: ["portfolio"] },
    ],
  },
];

/** Studied and practised, and queued for upcoming projects: nothing public on this page uses them yet. */
export const TOOLBOX: { group: string; tools: string[] }[] = [
  { group: "Languages", tools: ["C/C++", "SQL"] },
  { group: "Frontend", tools: ["shadcn/ui", "Tailwind", "SCSS", "EJS"] },
  { group: "Backend", tools: ["OAuth 2.0", "Temporal"] },
  { group: "AI", tools: ["Claude API", "Model Context Protocol"] },
  { group: "Testing", tools: ["Playwright E2E", "SonarQube", "Sentry", "Visual regression"] },
  {
    group: "AWS",
    tools: [
      "S3", "Lambda", "RDS", "EC2", "IAM", "CloudWatch", "EKS", "ECS", "CloudFront", "SQS", "SNS",
      "DynamoDB", "API Gateway", "VPC", "ELB", "CloudFormation", "CDK", "Secrets Manager", "Parameter Store",
    ],
  },
  { group: "DevOps", tools: ["Kubernetes", "Terraform", "Docker Compose", "CI/CD", "npm workspaces", "Postman", "Linux/Bash"] },
];

export const AI_PRACTICE: { title: string; body: string }[] = [
  {
    title: "Code review and debugging",
    body: "Reviewing diffs, tracing regressions and validating edge cases before merge.",
  },
  {
    title: "AI-native product development",
    body: "Building tools with LLMs as core infrastructure rather than a bolt-on feature.",
  },
  {
    title: "Workflow automation",
    body: "Scripting routine engineering tasks: test scaffolding, data validation, deploy checks.",
  },
  {
    title: "Prompt and context engineering",
    body: "Structuring prompts and tool integrations for reliable, repeatable output.",
  },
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
