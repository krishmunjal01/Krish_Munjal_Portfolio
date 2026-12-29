export type ProjectScreenshot = {
  src: string;
  alt: string;
};

export type ProjectImpact = {
  highlight?: string;
  text: string;
};

export type ProjectId =
  "ieee-cusb" | "netsense" | "eduauto" | "urban-eye" | "certifyai" | "dukaan-dost";

export type Project = {
  id: ProjectId;
  tag: string;
  headerMeta?: string;
  title: string;
  ownership: string;
  pitch: string;
  problem?: string;
  solution?: string;
  impact?: ProjectImpact[];
  tech: string[];
  thumbnail?: string;
  thumbnailAlt?: string;
  previewMotif?: "ieee-cusb" | "netsense" | "urban-eye";
  githubLink?: string;
  liveLink?: string;
  privateRepoLabel?: string;
  demoCredentials?: string;
  proprietaryLabel?: string;
  badge?: string;
  screenshots: ProjectScreenshot[];
};

export const FLAGSHIP_PROJECT: Project = {
  id: "ieee-cusb",
  tag: "Full-Stack Platform",
  title: "IEEE CUSB Digital Operations Platform",
  ownership: "Solo Build",
  pitch:
    "The official public website and internal operating platform for the IEEE Chandigarh University Student Branch, designed and built independently end-to-end.",
  tech: ["TanStack Start", "React 19", "TypeScript", "PostgreSQL", "Supabase", "pgvector"],
  thumbnail: "/ieee-cusb/1.webp",
  thumbnailAlt: "IEEE CUSB public website homepage",
  previewMotif: "ieee-cusb",
  liveLink: "https://ieeecusb.in/",
  screenshots: [
    { src: "/ieee-cusb/1.webp", alt: "IEEE CUSB public website homepage" },
    {
      src: "/ieee-cusb/2.webp",
      alt: "IEEE CUSB executive operations dashboard showing 1,559 active members",
    },
    { src: "/ieee-cusb/3.webp", alt: "IEEE CUSB live event QR entry and exit check-in scanner" },
    {
      src: "/ieee-cusb/4.webp",
      alt: "IEEE CUSB role management screen with 12-tier access control and fuzzy member search",
    },
    {
      src: "/ieee-cusb/5.webp",
      alt: "IEEE CUSB admin tools workspace featuring Pro QR Studio and bulk certificate dispatch",
    },
    {
      src: "/ieee-cusb/6.webp",
      alt: "IEEE CUSB Copilot embedded SOP RAG assistant inside the leadership dashboard",
    },
  ],
};

export const FEATURED_PROJECTS: Project[] = [
  {
    id: "netsense",
    tag: "Edge Networking",
    headerMeta: "Graviton '26 Winner",
    title: "NetSense",
    ownership: "Team Hackathon Project",
    pitch: "Software-defined multi-WAN edge gateway uniting Ethernet, 5G USB tethering, and Wi-Fi.",
    problem: "Single-link drops interrupt live calls, streams, and demos without warning.",
    solution:
      "A health-scored failover engine using latency, jitter, packet loss, captive portal detection, hysteresis, and anti-flapping safeguards.",
    impact: [
      { highlight: "Sub-15 ms Layer 3", text: "route switching in hardware failover testing" },
      { highlight: "18 passing unit tests", text: "plus live telemetry and fault injection" },
      { highlight: "1st Prize, Graviton 2026", text: "(₹75,000 team prize)" },
    ],
    tech: ["Python", "FastAPI", "PowerShell", "WebSockets"],
    previewMotif: "netsense",
    privateRepoLabel: "Private Repo",
    screenshots: [],
  },
  {
    id: "eduauto",
    tag: "School Automation Platform",
    title: "EduAuto - School Management Platform",
    ownership: "Solo Build",
    pitch:
      "Multi-tenant academic OS built around connected school workflows instead of isolated forms.",
    problem:
      "Schools rely on Excel marks, paper registers, manual timetables, and scattered notices.",
    solution:
      "A tenant-isolated full-stack platform with JWT RBAC and an OCR result-extraction pipeline backed by teacher verification.",
    impact: [
      { highlight: "~80% less manual effort", text: "estimated on test result processing" },
      { text: "Roll-number validation and human review before persistence" },
      { text: "Timetable conflict detection, leave approvals, and audit logs" },
    ],
    tech: ["React", "TypeScript", "Node.js", "Prisma", "PostgreSQL", "OCR"],
    thumbnail: "/eduautothumbnail.webp",
    thumbnailAlt: "EduAuto school management platform login screen",
    githubLink: "https://github.com/krishmunjal01/EduAuto",
    liveLink: "https://edu-auto.vercel.app/",
    demoCredentials: "Login: testadmin@gmail.com | Pass: testadmin",
    screenshots: [
      { src: "/eduauto/1.webp", alt: "EduAuto dashboard overview screen" },
      { src: "/eduauto/2.webp", alt: "EduAuto academic workflow interface" },
      { src: "/eduauto/3.webp", alt: "EduAuto class and student management view" },
      { src: "/eduauto/4.webp", alt: "EduAuto attendance tracking screen" },
      { src: "/eduauto/5.webp", alt: "EduAuto result processing pipeline view" },
      { src: "/eduauto/6.webp", alt: "EduAuto timetable and scheduling view" },
      { src: "/eduauto/7.webp", alt: "EduAuto notifications and leave management screen" },
      { src: "/eduauto/8.webp", alt: "EduAuto reporting and audit view" },
    ],
  },
  {
    id: "urban-eye",
    tag: "Road Intelligence",
    headerMeta: "Code Yudh Top 5",
    title: "Urban Eye",
    ownership: "Team Project · Simulated Prototype",
    pitch:
      "AI-powered urban road intelligence prototype built for BEL's SIH26124 problem statement.",
    problem:
      "Cities lack continuous, affordable visibility into road hazards across large networks.",
    solution:
      "Repurposes public transport fleets as mobile sensing nodes with telemetry ingestion, cross-bus verification, and a 3D digital twin.",
    impact: [
      { highlight: "Top 5, Code Yudh 2026", text: "at Chandigarh University" },
      { highlight: "12 simulated buses", text: "across 4 real road corridors in 3D" },
      { text: "Geospatial event correlation and road-health scoring" },
    ],
    tech: [
      "React 19",
      "TypeScript",
      "FastAPI",
      "Node.js",
      "Socket.IO",
      "Deck.gl",
      "MapLibre GL",
      "YOLOv8",
    ],
    previewMotif: "urban-eye",
    liveLink: "https://urban-eye-by-n2i.vercel.app/",
    githubLink: "https://github.com/krishmunjal01/Urban_Eye",
    screenshots: [],
  },
];

export const MORE_PROJECTS: Project[] = [
  {
    id: "certifyai",
    tag: "Document Pipeline",
    headerMeta: "Internal · IEEE CIS CUSB",
    title: "CertifyAI",
    ownership: "Solo Build · Integrated in IEEE CUSB",
    pitch:
      "Reusable certificate automation: place Name and UID fields once on a template, import Excel data, review manually, export ZIPs, or email each participant individually.",
    tech: ["React", "Python"],
    proprietaryLabel: "Internal: IEEE CIS CUSB",
    screenshots: [
      { src: "/certify/1.webp", alt: "CertifyAI event automation workflow screen" },
      { src: "/certify/2.webp", alt: "CertifyAI participant data ingestion view" },
      { src: "/certify/3.webp", alt: "CertifyAI certificate generation interface" },
      { src: "/certify/4.webp", alt: "CertifyAI batch distribution summary screen" },
    ],
  },
  {
    id: "dukaan-dost",
    tag: "Retail Workflow",
    headerMeta: "OpenAI Buildathon",
    badge: "OpenAI Buildathon Selection",
    title: "Dukaan Dost",
    ownership: "Solo Build · Early Prototype",
    pitch:
      "Lightweight retail workflow automation for local kirana stores covering order processing, itemized billing, and inventory tracking. Selected for the state-level OpenAI Buildathon.",
    tech: ["Python", "Pandas"],
    githubLink: "https://github.com/krishmunjal01/Dukaan-Dost",
    screenshots: [
      { src: "/dukaan-dost/1.webp", alt: "Dukaan Dost welcome menu on WhatsApp" },
      { src: "/dukaan-dost/2.webp", alt: "Dukaan Dost product browsing flow" },
      { src: "/dukaan-dost/3.webp", alt: "Dukaan Dost order placement step" },
      { src: "/dukaan-dost/4.webp", alt: "Dukaan Dost order confirmation message" },
      { src: "/dukaan-dost/5.webp", alt: "Dukaan Dost offers and support workflow" },
    ],
  },
];

export const ALL_PROJECTS: Project[] = [FLAGSHIP_PROJECT, ...FEATURED_PROJECTS, ...MORE_PROJECTS];

export type ClientProject = {
  title: string;
  subtitle: string;
  domainLabel: string;
  description: string;
  note?: string;
  tech: string[];
  link: string;
};

export const CLIENT_WORK: ClientProject[] = [
  {
    title: "Universal Educational & Charitable Trust",
    subtitle: "Where volunteers & donors connect",
    domainLabel: "universaleducationaltrust.org",
    description:
      "Nine-route SSR web application built with TanStack Start and React 19, featuring volunteer applications, CSR partnership inquiries, interactive photo galleries, donation pledges, and database-backed forms.",
    note: "Private repo · Payment gateway integration pending",
    tech: ["TanStack Start", "React 19", "TypeScript", "Supabase", "Drizzle"],
    link: "https://universaleducationaltrust.org/",
  },
  {
    title: "Minoti Memorials",
    subtitle: "A clear home for their mission",
    domainLabel: "minotimemorials.com",
    description:
      "Designed and deployed a responsive website for a charitable organization to support programme communication, accessibility, and public outreach with supporters.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://www.minotimemorials.com/",
  },
];
