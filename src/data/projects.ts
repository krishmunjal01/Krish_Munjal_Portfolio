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
    pitch:
      "Software-defined multi-WAN edge gateway uniting Ethernet, 5G USB tethering, and Wi-Fi to keep active sessions online without manual switching.",
    problem:
      "Single-link connections drop silently mid-call or mid-stream, while captive portals look connected locally even when real internet traffic is blocked.",
    solution:
      "Scores each uplink continuously on latency, jitter, loss, and captive portals, switching Layer 3 routes with anti-flap hysteresis.",
    impact: [
      {
        highlight: "Sub-15 ms Layer 3",
        text: "route switching measured in hardware failover testing",
      },
      {
        highlight: "Live telemetry & fault injection",
        text: "streaming real-time link health over WebSockets",
      },
      {
        highlight: "1st Prize, Graviton 2026",
        text: "(₹75,000 team prize at CGC University) for live hardware failover execution",
      },
    ],
    tech: ["Python", "FastAPI", "PowerShell", "WebSockets"],
    previewMotif: "netsense",
    privateRepoLabel: "Private team repository",
    screenshots: [],
  },
  {
    id: "eduauto",
    tag: "School Automation Platform",
    title: "EduAuto",
    ownership: "Solo Build",
    pitch:
      "Multi-tenant school operating platform connecting attendance, marks, timetables, and parent updates.",
    problem:
      "Schools run on disconnected Excel sheets, paper registers, manual timetables, and ad-hoc parent messages.",
    solution:
      "Isolates every school by tenant ID with JWT role access and a teacher-verified OCR pipeline before marks are saved or sent.",
    impact: [
      { highlight: "~80% less manual work", text: "estimated on test result entry via OCR" },
      {
        highlight: "Teacher-verified results",
        text: "checking roll numbers before parent dispatch",
      },
      {
        highlight: "Connected school workflows",
        text: "spanning timetables, attendance, leave, and audit logs",
      },
    ],
    tech: ["React", "TypeScript", "Node.js", "Prisma", "PostgreSQL", "OCR"],
    thumbnail: "/eduautothumbnail.webp",
    thumbnailAlt: "EduAuto school management platform login screen",
    githubLink: "https://github.com/krishmunjal01/EduAuto",
    liveLink: "https://edu-auto.vercel.app/",
    demoCredentials: "Login: testadmin@gmail.com | Pass: testadmin",
    screenshots: [
      { src: "/eduauto/1.webp", alt: "EduAuto school administration dashboard overview" },
      {
        src: "/eduauto/2.webp",
        alt: "EduAuto teacher management table with subject and section assignments",
      },
      { src: "/eduauto/3.webp", alt: "EduAuto class sections view with enrolled student counts" },
      {
        src: "/eduauto/4.webp",
        alt: "EduAuto system-wide attendance monitoring and correction log",
      },
      { src: "/eduauto/5.webp", alt: "EduAuto OCR report image upload screen for test results" },
      {
        src: "/eduauto/6.webp",
        alt: "EduAuto WhatsApp parent message template composer and live preview",
      },
      {
        src: "/eduauto/7.webp",
        alt: "EduAuto student leave request management with approval status filters",
      },
      {
        src: "/eduauto/8.webp",
        alt: "EduAuto timetable configuration and auto-generation workspace",
      },
    ],
  },
  {
    id: "urban-eye",
    tag: "Road Intelligence",
    headerMeta: "Code Yudh Top 5",
    title: "Urban Eye",
    ownership: "Team Project · Simulated Prototype",
    pitch:
      "Fleet-based road hazard monitoring and 3D corridor digital twin built for Bharat Electronics (SIH26124).",
    problem:
      "Dedicated survey vans are costly and infrequent, leaving road hazards unmapped between manual inspections.",
    solution:
      "Repurposes public transport fleets as mobile sensing nodes with telemetry ingestion, cross-bus verification, and a 3D digital twin.",
    impact: [
      {
        highlight: "Cross-bus verification",
        text: "correlating YOLOv8 detections spatially to filter isolated false positives",
      },
      {
        highlight: "12 simulated buses",
        text: "tracked across 4 real road corridors in a 3D digital twin",
      },
      {
        highlight: "Top 5, Code Yudh 2026",
        text: "among competing teams at Chandigarh University",
      },
    ],
    tech: ["React 19", "TypeScript", "FastAPI", "Socket.IO", "Deck.gl", "YOLOv8"],
    thumbnail: "/urban-eye/1.webp",
    thumbnailAlt: "Urban Eye transit corridor map tracking 12 active buses across Chandigarh",
    previewMotif: "urban-eye",
    liveLink: "https://urban-eye-by-n2i.vercel.app/",
    githubLink: "https://github.com/krishmunjal01/Urban_Eye",
    screenshots: [
      {
        src: "/urban-eye/1.webp",
        alt: "Urban Eye 2D transit corridor map tracking 12 active buses across Chandigarh",
      },
      {
        src: "/urban-eye/2.webp",
        alt: "Urban Eye 3D digital twin view showing simulated fleet buses across mapped corridors",
      },
      {
        src: "/urban-eye/3.webp",
        alt: "Urban Eye verified road pothole alert showing 94% confidence and cross-bus confirmation",
      },
      {
        src: "/urban-eye/4.webp",
        alt: "Urban Eye YOLOv8 road pothole bounding-box detection frame",
      },
      {
        src: "/urban-eye/5.webp",
        alt: "Urban Eye live bus telemetry and multi-camera inspection panel for BUS-002",
      },
    ],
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
      "Template-driven certificate studio with visual coordinate alignment, Excel batch imports, manual review, and individual email delivery, powering 500+ certificates inside IEEE CUSB.",
    tech: ["React", "TypeScript", "Node.js", "Python"],
    proprietaryLabel: "Internal: IEEE CIS CUSB",
    screenshots: [
      {
        src: "/certify/1.webp",
        alt: "CertifyAI platform overview showing events, participants, certificates, and emails delivered",
      },
      {
        src: "/certify/2.webp",
        alt: "CertifyAI create new event screen with certificate template upload",
      },
      {
        src: "/certify/3.webp",
        alt: "CertifyAI upload data and processing actions workspace for Excel import and email dispatch",
      },
      {
        src: "/certify/4.webp",
        alt: "CertifyAI live positioning editor adjusting Name and UID coordinates and font size",
      },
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
      "Chat-based retail workflow for local kirana stores covering multi-item ordering, itemized billing with offers, stock tracking, and owner profit & sales insights.",
    tech: ["Python", "Pandas", "Matplotlib"],
    githubLink: "https://github.com/krishmunjal01/Dukaan-Dost",
    screenshots: [
      {
        src: "/dukaan-dost/1.webp",
        alt: "Dukaan Dost welcome menu showing product list and daily offers on chat",
      },
      {
        src: "/dukaan-dost/2.webp",
        alt: "Dukaan Dost multi-item cart and checkout summary flow",
      },
      {
        src: "/dukaan-dost/3.webp",
        alt: "Dukaan Dost automatic offer calculation, itemized bill, and cash or UPI prompt",
      },
      {
        src: "/dukaan-dost/4.webp",
        alt: "Dukaan Dost PIN-protected owner admin menu with restock and offer commands",
      },
      {
        src: "/dukaan-dost/5.webp",
        alt: "Dukaan Dost all-time sales bar chart, daily profit summary, and stock levels",
      },
    ],
  },
];

export const ALL_PROJECTS: Project[] = [FLAGSHIP_PROJECT, ...FEATURED_PROJECTS, ...MORE_PROJECTS];

export type ClientProject = {
  title: string;
  subtitle: string;
  domainLabel: string;
  description: string;
  tech: string[];
  link: string;
};

export const CLIENT_WORK: ClientProject[] = [
  {
    title: "Universal Educational & Charitable Trust",
    subtitle: "Where volunteers & donors connect",
    domainLabel: "universaleducationaltrust.org",
    description:
      "Built a welcoming home for the trust's community outreach, making it simple for people to step up as volunteers, explore real work on the ground through field galleries, start CSR partnerships, and pledge their support.",
    tech: ["TanStack Start", "React 19", "TypeScript", "Supabase", "Drizzle"],
    link: "https://universaleducationaltrust.org/",
  },
  {
    title: "Minoti Memorials",
    subtitle: "A clear home for their mission",
    domainLabel: "minotimemorials.com",
    description:
      "Tells the story of a team working quietly across remote villages: helping underprivileged children learn, organizing rural medical camps, backing women's self-help and sustainable livelihoods, protecting the environment, and rushing in with disaster relief.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://www.minotimemorials.com/",
  },
];
