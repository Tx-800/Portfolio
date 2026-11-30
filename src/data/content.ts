/**
 * Single source of truth for all site copy. Edit text here; components only read it.
 *
 * Markers (rendered in mono with a dashed underline by <Txt> so they can't ship unnoticed):
 *   [placeholder: …]  information that is still missing
 *   [confirm: …]      needs the owner's confirmation
 *
 * Company showcase, written as "we" (a studio talking to a potential client). No invented
 * facts: no client counts, years, testimonials, awards or numbers we don't have. Automation
 * projects never name a client, company or internal system.
 */

/* ------------------------------------------------------------------ types */

export type ChapterId =
  | "boot"
  | "spark"
  | "websites"
  | "cockpit"
  | "pipeline"
  | "watchtower"
  | "agents"
  | "impact"
  | "builder"
  | "contact";

export type ProjectStatus = "client" | "product" | "concept" | "automation";
export type ProjectGroup = "agents" | "data" | "product" | "web";

export interface Chapter {
  id: ChapterId;
  number: string;
  name: string;
  heading: string;
  /** Words in the heading rendered with the signature gradient (must appear in `heading`). */
  accent?: string;
  intro: string;
  /** Boot is a loader overlay, so it is not shown on the progress rail. */
  inRail: boolean;
  /**
   * Mobile "pinned stage": 2–3 short lines that swap in the bottom card as scrolling scrubs the
   * station's animation. Keep them short and factual.
   */
  beats?: string[];
}

export interface FlowStep {
  title: string;
  detail: string;
}

export interface Outcome {
  label: string;
  before?: string;
  after: string;
  note?: string;
}

export interface Media {
  /** Automation solutions use diagrams; websites and products use screenshots. */
  kind: "screenshot" | "diagram";
  /**
   * Expected file under /public. The site checks it exists (same name as .png, .webp or .jpg
   * is accepted); until then a placeholder is shown, so nothing breaks or 404s.
   */
  src?: string;
  /** Optional images (e.g. covers for NDA projects) show nothing at all while missing. */
  optional?: boolean;
  alt: string;
  caption: string;
}

export interface CaseStudy {
  overview: string;
  problem: string[];
  built: string[];
  features: string[];
  flow: FlowStep[];
  /** "What it means for the client". */
  results: Outcome[];
  /** Only for in-progress products: keeps "Built" and "In progress" clearly separate. */
  progress?: { built: string[]; inProgress: string[] };
  media: Media[];
}

export interface ProjectLinks {
  live?: string;
  repo?: string;
  /** Shows "Coming soon" instead of a live link. */
  comingSoon?: boolean;
  /** Shown when there is no link at all, e.g. "Concept — not published". */
  note?: string;
}

export interface Project {
  slug: string;
  title: string;
  group: ProjectGroup;
  chapter: ChapterId;
  status: ProjectStatus;
  /** Only where the owner provided one, e.g. "Oct 2026". */
  date?: string;
  /** Short context line shown on cards, e.g. "IT services company". */
  context: string;
  tagline: string;
  summary: string;
  tech: string[];
  /** 3–5 short feature lines shown on the card (websites and agents). */
  highlights?: string[];
  links: ProjectLinks;
  caseStudy: CaseStudy;
}

export interface Metric {
  id: string;
  label: string;
  before?: string;
  after: string;
  note: string;
}

export interface SkillGroup {
  name: string;
  skills: { name: string; note?: string }[];
}

/** No dates: the experience section describes the work, not a timeline. */
export interface ExperienceItem {
  title: string;
  org: string;
  /** One short line for the mobile Data Core beat (≤ ~15 words). */
  short: string;
  points: string[];
}

export interface Contact {
  /** null = not provided yet; rendered as a highlighted placeholder. */
  email: string | null;
  /** Optional extras: hidden while null. */
  phone: string | null;
  linkedin: string | null;
}

/* ---------------------------------------------------------------- company */

/** Fill these in once; every page, title, footer, OG image and the JSON-LD read them. */
const COMPANY = "[COMPANY NAME]";
const SHORT_NAME = "[short name]";

export const profile = {
  name: COMPANY,
  /** Logo text in the header, the mobile chrome and the social card (followed by an accent "*"). */
  wordmark: SHORT_NAME,
  /** Site title: "<company> — Websites, automation & AI". */
  siteName: COMPANY,
  role: "Websites, automation & AI",
  /** The tagline. */
  focus: "Websites, automation and AI that make businesses look sharp and run faster.",
  headline: "We build websites, automations and AI agents that work as hard as you do.",
  headlineAccent: "work as hard as you do.",
  intro: ["From stunning 3D websites like this one to automations that remove hours of manual work."],
  /** Used for SEO descriptions and the Classic View summary. */
  summary: `${COMPANY} builds websites, automations and AI agents: 3D and business websites that win trust, and automation that removes manual work.`,
  stackHighlights: ["React / Next.js", "Node.js / Express", ".NET / C#", "Python", "Snowflake", "OpenAI API"],
} as const;

export const contact: Contact = {
  email: null, // [placeholder: business email]
  phone: null, // optional: WhatsApp / phone, e.g. "+91 …"
  linkedin: null, // optional: LinkedIn company page URL
};

/* --------------------------------------------------------------- chapters */

export const chapters: Chapter[] = [
  {
    id: "boot",
    number: "00",
    name: "Boot",
    heading: "Booting the pipeline",
    intro: "Loading the journey.",
    inRail: false,
  },
  {
    id: "spark",
    number: "01",
    name: "The Spark",
    heading: profile.headline,
    accent: profile.headlineAccent,
    intro: profile.intro[0],
    inRail: true,
    beats: ["Websites, automations and AI agents.", "From 3D websites to automations that remove manual work.", "Scroll to follow the data."],
  },
  {
    id: "websites",
    number: "02",
    name: "Where Data Is Born",
    heading: "Websites that win trust.",
    accent: "win trust.",
    intro: "Fast, clear websites that make a business look as good as it is — and turn visitors into enquiries.",
    inRail: true,
  },
  {
    id: "cockpit",
    number: "03",
    name: "The Cockpit",
    heading: "Products we build.",
    accent: "we build.",
    intro:
      "LocalPilot is our own product: one dashboard for managing many local businesses' Google Business Profiles, with AI features on the way.",
    inRail: true,
    beats: ["One dashboard for many Google Business Profiles.", "Built: profile checks, updates and posts per business.", "In progress: AI captions and images."],
  },
  {
    id: "pipeline",
    number: "04",
    name: "The Pipeline & Warehouse",
    heading: "Data that refreshes itself.",
    accent: "refreshes itself.",
    intro: "We connect your databases and feeds into one data platform whose reporting tables keep themselves up to date.",
    inRail: true,
    beats: ["Databases, apps and ad-spend feeds.", "Pipelines load everything into one place.", "Tables that refresh on their own."],
  },
  {
    id: "watchtower",
    number: "05",
    name: "The Watchtower",
    heading: "Data you can trust, every morning.",
    accent: "every morning.",
    intro: "An agent checks every table each day, alerts your team when data falls behind and points to the likely cause.",
    inRail: true,
    beats: ["Every table, checked every day.", "Older than 24 hours? Alert sent.", "The likely cause, suggested by AI."],
  },
  {
    id: "agents",
    number: "06",
    name: "The Agents",
    heading: "AI agents that do the busywork.",
    accent: "busywork.",
    intro: "Agents that read requests, check reports and reply by email — so your team stops doing it by hand.",
    inRail: true,
    beats: ["Test reports reviewed, outcome emailed.", "New database fields, added by one email.", "Tap a cluster to focus it."],
  },
  {
    id: "impact",
    number: "07",
    name: "The Impact",
    heading: "What changes for your team.",
    accent: "your team.",
    intro: "Before and after, for the people who use what we build.",
    inRail: true,
  },
  {
    id: "builder",
    number: "08",
    name: "What We Do",
    heading: "What we do",
    accent: "we do",
    intro: "From the first idea to the system that runs your business.",
    inRail: true,
    beats: ["3D & animated websites, business websites.", "Web applications and workflow automation.", "AI agents and data platforms."],
  },
  {
    id: "contact",
    number: "09",
    name: "Your Turn",
    heading: "Let's build your next website.",
    accent: "next website.",
    intro: "Tell us what you need — we'll reply with ideas and a plan.",
    inRail: true,
    beats: ["A website to build?", "A process to automate?", "Tell us — we'll reply with a plan."],
  },
];

/** Chapters shown in navigation: Boot is a loader, so the rail starts at Chapter 1. */
export const railChapters = chapters.filter((chapter) => chapter.inRail);

/* ------------------------------------------------------------------- boot */

export const boot = {
  lines: [`> connecting to ${COMPANY}… ok`, "> loading projects… ok", "> system ready"],
  startLabel: "Start the journey",
  skipLabel: "Skip to projects",
  /** Listed by `help`, in this order. */
  commands: [
    { name: "about", description: "Who we are" },
    { name: "projects", description: "Our work" },
    { name: "agents", description: "AI agents we build" },
    { name: "contact", description: "Get in touch" },
    { name: "classic", description: "Open the classic (no 3D) view" },
    { name: "sudo hire", description: "You know what this does ;)" },
  ],
  /** Terminal replies. `{cmd}` is replaced with what the visitor typed. */
  messages: {
    title: "Boot terminal",
    hint: "Type help to see available options, or press Start the journey.",
    helpTitle: "Available options:",
    helpPrompt: "Enter any option below:",
    inputLabel: "Terminal command",
    notFound: "command not found: {cmd} — type help to see available options",
    sudoHire: "Let's build something together.",
    navigating: "routing…",
  },
} as const;

/* ---------------------------------------------------------------- UI text */

/** A tiny fact floating beside the Data Core. `detail` (optional) shows when it's tapped. */
export interface Satellite {
  label: string;
  detail?: string;
}

/**
 * Mobile "Data Core" layout (served at "/" to phones, route /m): fixed UI and the short texts
 * placed around the Core. Short versions of facts that exist in full in the projects above;
 * keep at most ~25 words on screen per beat.
 */
export const coreText = {
  menu: "Menu",
  closeMenu: "Close menu",
  menuTitle: "Chapters",
  fullJourney: "Full journey",
  classicView: "Classic view",
  scrollHint: "Scroll to continue",
  readCaseStudy: "Read case study",
  dragHint: "Drag the core",
  cockpitHeading: ["Products", "we build."],
  built: "Built",
  inProgress: "In progress",
  /** Satellites per website (details are the projects' own feature lines, shortened). */
  siteSatellites: {
    "ovi-iot-solutions": [
      { label: "7 solutions", detail: "Seven solution pages, from smart water metering to ATEX zone sensors." },
      { label: "8 sectors", detail: "Eight sector pages, from apartments to irrigation & agriculture." },
      { label: "Enquiry form", detail: "Contact form with an “area of interest” dropdown." },
    ],
    "corporate-website-hiring-system": [
      { label: "Careers system", detail: "Candidates submit their profile and CV through a careers form." },
      { label: "Auto emails", detail: "A confirmation to every applicant, and an email to HR with the CV attached." },
      { label: "Excel export", detail: "Admin dashboard listing all applicants, with filters and one-click export to Excel." },
    ],
    "course-admissions-website": [
      { label: "Course listing", detail: "Every course listed with its key details." },
      { label: "Syllabus leads", detail: "Students share their contact details before the syllabus PDF is delivered." },
      { label: "Chatbot", detail: "A chatbot that answers common questions." },
    ],
  } as Record<string, Satellite[]>,
  /** Four of the stack highlights, floating around the orb. */
  sparkSatellites: ["React / Next.js", "Python", "Snowflake", "OpenAI API"],
  /** LocalPilot, short: Built vs In progress (full lists in the case study). */
  dashboardBuilt: [
    "Next.js + Supabase platform",
    "Multi-business dashboard",
    "Profile checks & updates",
    "Post writing",
    "Approval step [confirm: built or in progress]",
  ],
  dashboardInProgress: ["AI captions & images (OpenAI API)", "Rotating topics & styles"],
  pipelineHeading: ["Data that", "refreshes itself."],
  pipelineSources: ["Databases", "Apps", "Ad spend"],
  pipelineFlow: ["Sources", "Raw → Curated"],
  watchtowerDaily: ["Checks freshness", "every morning."],
  watchtowerStale: ["Older than 24h?", "Alert sent."],
  watchtowerCause: ["Likely cause", "suggested by AI."],
  freshness: ["Fresh < 24h", "Stale > 24h"],
  /** Agent clusters: tap targets that focus one cluster of the network. */
  clusters: ["Reports", "Fields"],
  clusterHint: "Tap a cluster to focus it",
  /** Impact, first beat: the before in outline (struck through), the after huge in the gradient. */
  impactFields: { label: "New database fields", before: "Many people", beforeNote: "+ a developer", after: "One email", note: "No developer, no back-and-forth." },
  builderHeading: "What we do",
  builderAccent: "we do",
  /** The Builder's work beats: "How we work", in three steps (the full five are on desktop and in the Classic View). */
  workBeats: [
    { label: "How we work", title: "Discover → Design", line: "We learn your business, then plan and design the experience." },
    { label: "How we work", title: "Build → Launch", line: "We build it properly, test everything and take it live." },
    { label: "How we work", title: "Support", line: "We stay on hand for updates, fixes and the next idea." },
  ],
  spinHint: "Drag to spin",
  contactRing: "Let's build something",
  links: { email: "Email us", phone: "WhatsApp", linkedin: "LinkedIn" },
} as const;

export const notFoundText = {
  label: "404 — signal lost",
  heading: "This packet got lost.",
  body: "It left the pipeline and never arrived. The page you're looking for doesn't exist or has moved.",
  home: "Back to our work",
  classic: "Classic view",
} as const;

export const uiText = {
  cursor: { open: "Open", drag: "Drag" },
  caseStudy: {
    close: "Close case study",
    swipeHint: "Swipe down to close",
    backToJourney: "Back to the journey",
    sections: {
      overview: "Overview",
      challenge: "The challenge",
      built: "What we built",
      progress: "Built vs in progress",
      features: "Key features",
      how: "How it works",
      tech: "Tech",
      outcome: "What it means for the client",
      status: "Status",
      links: "Links",
      diagram: "Diagram",
      screenshots: "Screenshots",
    },
  },
  header: { cta: "Start a project" },
  /** Section labels for the services and process blocks (journey + Classic View). */
  sections: {
    services: { label: "Services", title: "What we do", accent: "we do" },
    process: { label: "Process", title: "How we work", accent: "we work" },
    work: {
      label: "Work",
      title: "Selected work",
      intro: "Every project opens a full case study: the challenge, what we built, how it works and what it means for the client.",
      groups: {
        automation: { title: "Automation & AI", description: "Agents and data platforms that remove manual work." },
        web: { title: "Websites & products", description: "Client websites, a concept and our own product." },
      },
    },
  },
  /** Classic View summary terms. */
  facts: { focus: "What we do", results: "Outcomes", stack: "Stack" },
} as const;

/* ---------------------------------------------------------- 3D scene text */

/** Short decorative labels drawn inside the 3D scene (aria-hidden; the HTML says the same). */
export const sceneLabels = {
  stale: "stale > 24h",
  staleDiagnosis: "schema change detected",
  newField: "new field",
  viewReport: "View report",
} as const;

/* --------------------------------------------------------------- statuses */

export const statusLabels: Record<ProjectStatus, string> = {
  client: "Client project",
  product: "Our product — in development",
  concept: "Concept project",
  automation: "Automation solution",
};

/* --------------------------------------------------------------- projects */

export const projects: Project[] = [
  /* ---------------------------------------------- Chapter 2: websites */
  {
    slug: "ovi-iot-solutions",
    title: "OVI IoT Solutions",
    group: "web",
    chapter: "websites",
    status: "client",
    date: "Oct 2026",
    context: "Client website",
    tagline: "Business website for a leading end-to-end IoT solutions company.",
    summary:
      "A multi-page site presenting LoRaWAN and NB-IoT solutions for cities, utilities and industrial operators — 7 solution pages, 8 sector pages and dedicated service pages.",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    highlights: ["7 solution pages and 8 sector pages", "Service pages", "Solution architecture section", "Lead form with an “area of interest” dropdown"],
    links: { live: "https://ovi-iot-solutions.vercel.app/" },
    caseStudy: {
      overview:
        "OVI IoT Solutions provides end-to-end IoT solutions on LoRaWAN and NB-IoT connectivity for cities, utilities and industrial operators. We designed and built their business website.",
      problem: [
        "OVI covers a wide range of solutions, sectors and services. The website had to present all of it clearly, so every kind of visitor — a municipality, a utility, an industrial operator — can quickly find what is relevant to them.",
      ],
      built: [
        "A multi-page business website with a dedicated page for each of the 7 solutions, 8 sector pages and service pages.",
        "A “solution architecture” section that explains the 4-stage data flow: end devices → gateways → network server → applications.",
        "A contact form whose “area of interest” dropdown lists every solution and service.",
      ],
      features: [
        "7 solution pages: smart water metering, smart street lighting, water leak detection, water quality monitoring, water level monitoring, people & asset tracking, ATEX zone sensors",
        "8 sector pages: apartments, gated communities, commercial buildings, industries, municipalities, smart cities, utility companies, irrigation & agriculture",
        "Service pages: consultancy & tender preparation, RF planning & site survey",
        "Solution architecture section explaining the 4-stage data flow",
        "Contact form with an “area of interest” dropdown covering every solution and service",
        "Accessibility skip link, Open Graph / Twitter metadata, fully responsive layout",
      ],
      flow: [
        { title: "Land", detail: "Visitors arrive on a home page that introduces OVI's end-to-end IoT offering." },
        { title: "Find", detail: "They navigate by solution, by sector or by service to the page that fits them." },
        { title: "Understand", detail: "The solution architecture section shows how data moves from devices to applications." },
        { title: "Enquire", detail: "The contact form captures their area of interest along with the enquiry." },
      ],
      results: [
        { label: "Solution pages", after: "7" },
        { label: "Sector pages", after: "8" },
        { label: "Status", after: "Live", note: "[placeholder: any client feedback or results]" },
      ],
      media: [
        { kind: "screenshot", src: "/images/projects/ovi-iot-solutions/hero.png", alt: "OVI IoT Solutions home page", caption: "Home page" },
        { kind: "screenshot", src: "/images/projects/ovi-iot-solutions/solution.png", alt: "An OVI solution page", caption: "Solution page" },
        { kind: "screenshot", src: "/images/projects/ovi-iot-solutions/contact.png", alt: "OVI contact form with area-of-interest dropdown", caption: "Contact form" },
      ],
    },
  },
  {
    slug: "corporate-website-hiring-system",
    title: "Corporate Website & Hiring System",
    group: "web",
    chapter: "websites",
    status: "client",
    context: "IT services company",
    tagline: "A corporate website that also runs the hiring inbox.",
    summary:
      "A corporate website for an IT services company, with a careers system that emails applicants and HR automatically and gives HR one dashboard with filters and Excel export.",
    tech: ["Custom CSS", "JavaScript", "PHP", "SMTP"],
    highlights: [
      "Service pages",
      "Careers form with CV upload",
      "Automatic emails to the applicant and to HR",
      "Admin dashboard with filters and Excel export",
    ],
    links: { note: "Client site — no public link" },
    caseStudy: {
      overview:
        "A corporate website for an IT services company, plus a working careers system that takes the manual work out of hiring.",
      problem: [
        "The company needed a professional website for its services — and a way to handle job applications without sorting through the hiring inbox by hand.",
      ],
      built: [
        "A corporate website with a page for each service.",
        "A careers system: candidates submit their profile and CV; the applicant gets a confirmation email and HR gets an email with the CV attached.",
        "A login-protected admin dashboard listing every applicant, with filters and one-click export to Excel.",
      ],
      features: [
        "Service pages",
        "Careers form where candidates submit their profile and CV",
        "Automatic confirmation email to every applicant",
        "Automatic email to HR with the CV attached",
        "Admin dashboard listing all applicants with their details",
        "Filters and one-click export to Excel",
      ],
      flow: [
        { title: "Apply", detail: "A candidate fills in their profile and uploads a CV on the careers page." },
        { title: "Store", detail: "A PHP backend saves the application and the CV." },
        { title: "Notify", detail: "SMTP sends a confirmation to the candidate and an email to HR with the CV attached." },
        { title: "Review", detail: "HR logs in to the dashboard, filters applicants and exports the list to Excel." },
      ],
      results: [
        { label: "Applications", after: "One dashboard", note: "Every applicant in one place, ready to filter and export" },
        { label: "Emails", after: "Automatic", note: "Applicants and HR hear back without anyone typing" },
        { label: "First impression", after: "Professional", note: "A website that presents every service clearly" },
      ],
      media: [
        { kind: "screenshot", src: "/images/projects/corporate-website-hiring-system/hero.png", alt: "Corporate website home page", caption: "Home page" },
        { kind: "screenshot", src: "/images/projects/corporate-website-hiring-system/careers.png", alt: "Careers application form", caption: "Careers form" },
        { kind: "screenshot", src: "/images/projects/corporate-website-hiring-system/admin.png", alt: "Admin applicant dashboard", caption: "Admin dashboard" },
      ],
    },
  },
  {
    slug: "course-admissions-website",
    title: "Course & Admissions Website",
    group: "web",
    chapter: "websites",
    status: "concept",
    context: "Education concept",
    tagline: "A course website that turns visitors into leads and answers their questions.",
    summary:
      "Students browse the courses, download a detailed syllabus after sharing their contact details, and get instant answers from a chatbot.",
    tech: ["HTML", "CSS", "JavaScript"],
    highlights: [
      "Course listing with key details",
      "Syllabus download with lead capture",
      "Chatbot for common questions",
      "Glassmorphism UI, fully responsive",
    ],
    links: { note: "Concept — not published" },
    caseStudy: {
      overview:
        "A course and admissions website concept: students browse the courses, download a detailed syllabus after sharing their contact details, and get instant answers from a chatbot.",
      problem: [
        "A course website has to turn interested students into leads — while answering the questions they ask again and again.",
      ],
      built: [
        "A course listing with the key details of each course.",
        "A “Download syllabus” flow: the student shares their contact details first, then receives the syllabus PDF.",
        "A chatbot that answers common questions.",
        "A glassmorphism UI with smooth scrolling and a fully responsive layout.",
      ],
      features: [
        "Course listing with key details for each course",
        "“Download syllabus” with lead capture before the PDF is delivered",
        "Chatbot for common questions",
        "Glassmorphism UI with smooth scrolling",
        "Fully responsive layout",
      ],
      flow: [
        { title: "Browse", detail: "Students explore the available courses." },
        { title: "Request", detail: "They click “Download syllabus”." },
        { title: "Share details", detail: "They enter their contact details (lead capture)." },
        { title: "Receive", detail: "The syllabus PDF is delivered." },
      ],
      results: [
        { label: "Leads", after: "Every download", note: "Contact details collected before the syllabus" },
        { label: "Questions", after: "Answered instantly", note: "The chatbot handles the common ones" },
      ],
      media: [
        { kind: "screenshot", src: "/images/projects/course-admissions-website/hero.png", alt: "Course listing", caption: "Courses" },
        { kind: "screenshot", src: "/images/projects/course-admissions-website/syllabus.png", alt: "Syllabus download form", caption: "Syllabus lead capture" },
      ],
    },
  },

  /* ---------------------------------------------- Chapter 3: cockpit */
  {
    slug: "localpilot",
    title: "LocalPilot",
    group: "product",
    chapter: "cockpit",
    status: "product",
    context: "Our product",
    tagline: "The AI marketing cockpit for local businesses.",
    summary:
      "One dashboard to manage many Google Business Profiles — check and update profiles and write posts that improve each business's visibility. The platform is built; AI features are in progress.",
    tech: ["Next.js", "Supabase", "Tailwind CSS", "OpenAI API (in progress)"],
    links: { live: "https://localpilot-rust.vercel.app/" },
    caseStudy: {
      overview:
        "LocalPilot is a full-stack platform for managing multiple Google Business Profiles in one place: check and update each profile and write posts that improve the business's online visibility. The platform is built; AI-generated content is in progress.",
      problem: [
        "Looking after many local businesses means jumping between separate Google Business Profiles to check details, make updates and keep posting — one business at a time.",
      ],
      built: [
        "A full-stack platform built with Next.js, Supabase and Tailwind CSS.",
        "One centralised dashboard for managing many businesses' Google Business Profiles.",
        "Profile checks and updates, and post writing for each business.",
      ],
      features: [
        "Multi-client: many local businesses managed from one dashboard",
        "Check and update Google Business Profiles",
        "Write posts that improve each business's online visibility",
        "Human approval: nothing goes live until the user clicks Approve",
        "AI-generated, on-brand captions and images per client (in progress)",
      ],
      flow: [
        { title: "Add businesses", detail: "Connect the local businesses you manage to one dashboard." },
        { title: "Check & update", detail: "Review each Google Business Profile and keep it up to date." },
        { title: "Draft posts", detail: "Write posts for each business — AI drafting is in progress." },
        { title: "Approve", detail: "Nothing goes live until you click Approve." },
      ],
      results: [
        { label: "Platform", after: "Built", note: "Full stack live on Vercel" },
        { label: "AI features", after: "In progress", note: "OpenAI API for captions and images" },
        { label: "Publishing", after: "Approval-gated", note: "A human approves every post" },
      ],
      progress: {
        built: [
          "Full-stack platform (Next.js, Supabase, Tailwind CSS)",
          "Central dashboard for multiple Google Business Profiles",
          "Check and update profiles",
          "Write posts per business",
          "Human approval before anything goes live [confirm: built or in progress]",
        ],
        inProgress: [
          "OpenAI API integration to generate on-brand post captions and images per client",
          "Topics and styles that rotate automatically",
        ],
      },
      media: [
        { kind: "screenshot", src: "/images/projects/localpilot/hero.png", alt: "LocalPilot multi-client dashboard", caption: "Dashboard" },
        { kind: "screenshot", src: "/images/projects/localpilot/approval.png", alt: "LocalPilot post editor with approval", caption: "Post approval" },
      ],
    },
  },

  /* ---------------------------------------------- Chapter 4: pipeline */
  {
    slug: "live-data-platform",
    title: "Live Data Platform",
    group: "data",
    chapter: "pipeline",
    status: "automation",
    context: "Data platform",
    tagline: "Pipelines and auto-refreshing tables that keep reporting data up to date.",
    summary:
      "Pipelines bring data from databases and marketing feeds into one platform, where tables refresh on their own — so reports always show today's numbers.",
    tech: ["Snowflake", "Dynamic tables", "SQL", "Python", "pm2"],
    links: { note: "Private systems — no public link" },
    caseStudy: {
      overview:
        "A data platform that brings operational databases and marketing feeds into one place and keeps the reporting tables up to date automatically.",
      problem: [
        "Business data often lives in separate systems — operational databases, a document store, ad-spend feeds — so reports are slow to build and quickly out of date.",
      ],
      built: [
        "Scheduled Python pipelines that load each source into a raw layer in Snowflake.",
        "Dynamic tables that filter and transform the raw data into a curated layer that refreshes automatically.",
        "A sync timestamp on every table, so freshness can be checked at any time.",
      ],
      features: [
        "Databases, a document store and ad-spend feeds in one platform",
        "Scheduled Python pipelines",
        "Layered architecture: raw → curated",
        "Dynamic tables keep curated data up to date automatically",
        "Sync timestamp on every table, used by the Data Freshness Agent",
      ],
      flow: [
        { title: "Sources", detail: "Operational databases, a document store and ad-spend feeds." },
        { title: "Sync", detail: "Scheduled Python pipelines load the data into Snowflake." },
        { title: "Raw layer", detail: "Source data lands as-is, stamped with its sync time." },
        { title: "Curated layer", detail: "Dynamic tables filter and transform it, refreshing automatically." },
      ],
      results: [
        { label: "Reporting data", after: "Always current", note: "Tables refresh on their own" },
        { label: "Sources", after: "One platform", note: "No more exporting and stitching by hand" },
      ],
      media: [{ kind: "diagram", alt: "Sources to raw to curated data flow", caption: "Data flow" }, { kind: "screenshot", src: "/images/projects/live-data-platform/hero.png", alt: "Live Data Platform cover image", caption: "Cover", optional: true }],
    },
  },

  /* ---------------------------------------------- Chapter 5: watchtower */
  {
    slug: "data-freshness-agent",
    title: "Data Freshness Agent",
    group: "data",
    chapter: "watchtower",
    status: "automation",
    context: "AI agent",
    tagline: "Every table checked daily, alerts when data is stale and AI that suggests the likely cause.",
    summary:
      "Checks every table every day, alerts the team when data is older than 24 hours and uses AI to suggest the likely cause.",
    tech: ["Snowflake", "Snowflake Cortex", "SQL"],
    links: { note: "Private systems — no public link" },
    caseStudy: {
      overview:
        "An agent that checks every table every day, alerts the team when data is older than 24 hours, sends a daily report and uses AI to suggest the likely cause.",
      problem: [
        "When a table quietly falls behind, people make decisions on old numbers. The team needs to know quickly — and know where to start fixing.",
      ],
      built: [
        "An agent, built inside Snowflake, that checks every table daily using the sync timestamp on each one.",
        "Any table older than 24 hours is flagged as stale and the team gets an email alert automatically.",
        "An LLM on Snowflake Cortex suggests the likely cause — for example a schema change versus another failure.",
        "A daily report is sent automatically.",
      ],
      features: [
        "Built entirely inside Snowflake",
        "Runs daily across every table",
        "24-hour freshness rule",
        "Automatic email alerts",
        "AI-suggested likely cause, e.g. schema change vs. other failure",
        "Automatic daily report",
      ],
      flow: [
        { title: "Check", detail: "Runs daily across every table." },
        { title: "Compare", detail: "Older than 24 hours means stale." },
        { title: "Alert", detail: "An email alert goes to the team automatically." },
        { title: "Diagnose", detail: "AI suggests the likely cause, such as “schema change detected”." },
        { title: "Report", detail: "A daily report is sent automatically." },
      ],
      results: [
        { label: "Stale data", after: "Flagged every morning", note: "Before anyone builds a report on it" },
        { label: "Triage", after: "Faster", note: "The likely cause arrives with the alert" },
      ],
      media: [{ kind: "diagram", alt: "Daily check, alert, diagnosis and report flow", caption: "Agent flow" }, { kind: "screenshot", src: "/images/projects/data-freshness-agent/hero.png", alt: "Data Freshness Agent cover image", caption: "Cover", optional: true }],
    },
  },

  /* ---------------------------------------------- Chapter 6: agents */
  {
    slug: "report-review-agent",
    title: "Report Review Agent",
    group: "agents",
    chapter: "agents",
    status: "automation",
    context: "AI agent",
    tagline: "Test reports reviewed against your rules, with the outcome emailed back and the full report one click away.",
    summary:
      "Analyses test reports against predefined rules, stores the results and emails the outcome — with a “View report” button for the full report.",
    tech: ["Snowflake", "Email"],
    highlights: [
      "Checks each test report against predefined rules",
      "Stores every result",
      "Emails the outcome back",
      "“View report” button opens the full report",
    ],
    links: { note: "Private systems — no public link" },
    caseStudy: {
      overview:
        "An agent that analyses test reports against predefined rules, stores the results and emails the outcome, with a “View report” button that opens the full stored report.",
      problem: ["Checking every test report by hand against the same rules is slow, repetitive and easy to get wrong."],
      built: [
        "An agent that analyses each incoming test report against predefined rules.",
        "Every result is stored.",
        "The outcome is emailed back, with a “View report” button that opens the full stored report.",
      ],
      features: [
        "Analysis against predefined rules",
        "Results stored in Snowflake",
        "Outcome emailed back automatically",
        "“View report” button in the reply opens the full report",
      ],
      flow: [
        { title: "Receive", detail: "A test report comes in." },
        { title: "Analyse", detail: "The agent checks it against the predefined rules." },
        { title: "Store", detail: "The result is stored." },
        { title: "Reply", detail: "The outcome is emailed back." },
        { title: "View", detail: "“View report” opens the full stored report." },
      ],
      results: [
        { label: "Reports", before: "Checked by hand", after: "Reviewed automatically" },
        { label: "Answers", after: "By email", note: "With a “View report” button for the details" },
      ],
      media: [{ kind: "diagram", alt: "Test report to analysis to storage to email reply flow", caption: "Agent flow" }, { kind: "screenshot", src: "/images/projects/report-review-agent/hero.png", alt: "Report Review Agent cover image", caption: "Cover", optional: true }],
    },
  },
  {
    slug: "email-to-database-agent",
    title: "Email-to-Database Agent",
    group: "agents",
    chapter: "agents",
    status: "automation",
    context: "AI agent",
    tagline: "New database fields, added by one email — no developer, no back-and-forth.",
    summary:
      "The right person emails a request; the agent adds the new field to the database automatically and replies when it's done.",
    tech: ["Snowflake", "Zapier", "Gmail"],
    highlights: [
      "Requests by plain email",
      "Adds the new field to the database automatically",
      "Replies when it's done",
      "No developer involved",
    ],
    links: { note: "Private systems — no public link" },
    caseStudy: {
      overview:
        "An agent that lets the right person add a new database field just by sending an email. It adds the field automatically and replies when it's done — no developer, no back-and-forth.",
      problem: [
        "New requirements keep bringing new fields that must be added to the database.",
        "Each one meant coordinating with several people and waiting for a developer.",
      ],
      built: [
        "An agent, built with Snowflake, Zapier and Gmail, that reads field requests sent by email.",
        "It adds the requested field(s) to the database automatically.",
        "It replies to the sender when it's done.",
      ],
      features: [
        "Requests by plain email — no tickets",
        "Reads incoming requests through Gmail",
        "Picks out the field(s) to add",
        "Adds the new field(s) to the database automatically",
        "Replies when it's done",
      ],
      flow: [
        { title: "Email", detail: "The right person describes the new field(s) in an email." },
        { title: "Read", detail: "The agent picks up the request through Gmail." },
        { title: "Extract", detail: "It takes the field(s) that need to be added." },
        { title: "Add", detail: "The new field(s) are added to the database." },
        { title: "Confirm", detail: "The agent replies when it's done." },
      ],
      results: [
        { label: "Adding a field", before: "Many people + a developer", after: "One email" },
        { label: "Confirmation", after: "Automatic", note: "A reply as soon as the field is added" },
      ],
      media: [{ kind: "diagram", alt: "Email to agent to database flow", caption: "Agent flow" }, { kind: "screenshot", src: "/images/projects/email-to-database-agent/hero.png", alt: "Email-to-Database Agent cover image", caption: "Cover", optional: true }],
    },
  },
];

/* ---------------------------------------------------------------- metrics */

/** Impact: before → after statements, no invented numbers. */
export const metrics: Metric[] = [
  {
    id: "fields",
    label: "New database fields",
    before: "Many people + a developer",
    after: "One email",
    note: "The Email-to-Database Agent adds the field and replies when it's done.",
  },
  {
    id: "review",
    label: "Test reports",
    before: "Checked by hand",
    after: "Reviewed automatically",
    note: "The Report Review Agent checks every report and emails the outcome.",
  },
  {
    id: "freshness",
    label: "Data freshness",
    before: "Stale data discovered too late",
    after: "Flagged every morning",
    note: "The Data Freshness Agent checks every table, every day.",
  },
  {
    id: "websites",
    label: "Your website",
    before: "A plain website",
    after: "A site visitors remember",
    note: "Websites that build trust and turn visitors into enquiries.",
  },
];

/* --------------------------------------------------------------- services */

/** "What we do": the services (grouped in four columns; the last one is the tech we build with). */
export const skillGroups: SkillGroup[] = [
  {
    name: "Websites",
    skills: [
      { name: "3D & animated websites", note: "remembered" },
      { name: "Business websites", note: "trusted" },
    ],
  },
  {
    name: "Software",
    skills: [
      { name: "Web applications", note: "dashboards, portals" },
      { name: "Workflow automation", note: "less manual work" },
    ],
  },
  {
    name: "AI & data",
    skills: [
      { name: "AI agents", note: "they read, check, reply" },
      { name: "Data platforms", note: "always up to date" },
    ],
  },
  {
    name: "Tech we use",
    skills: [{ name: "React / Next.js" }, { name: "Node.js" }, { name: "Python" }, { name: "Snowflake" }, { name: "OpenAI API" }],
  },
];

/* ----------------------------------------------------------- how we work */

/** "How we work": five steps (no dates, no timeline). */
export const experience: ExperienceItem[] = [
  { title: "Discover", org: "Step 01", short: "We learn your business and your goals.", points: ["We learn your business, your customers and what success looks like."] },
  { title: "Design", org: "Step 02", short: "We plan and design the experience.", points: ["We plan the structure and design how it looks, feels and moves."] },
  { title: "Build", org: "Step 03", short: "We build it properly.", points: ["We build it fast, clean and responsive — with automation and AI where it helps."] },
  { title: "Launch", org: "Step 04", short: "We test and go live.", points: ["We test everything and take it live."] },
  { title: "Support", org: "Step 05", short: "We stay on hand.", points: ["We stay on hand for updates, fixes and the next idea."] },
];

/* ----------------------------------------------------------------- footer */

export const footer = {
  note: `© 2026 ${COMPANY}`,
} as const;

/* ---------------------------------------------------------------- helpers */

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getChapter(id: ChapterId): Chapter {
  const chapter = chapters.find((c) => c.id === id);
  if (!chapter) throw new Error(`Unknown chapter: ${id}`);
  return chapter;
}

export function projectsInChapter(id: ChapterId): Project[] {
  return projects.filter((project) => project.chapter === id);
}

export function projectsInGroups(groups: ProjectGroup[]): Project[] {
  return projects.filter((project) => groups.includes(project.group));
}
