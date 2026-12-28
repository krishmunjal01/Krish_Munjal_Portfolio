export type ProjectScreenshot = {
  src: string;
  alt: string;
};

export type ProjectImpact = {
  highlight?: string;
  text: string;
};

export type ProjectId = "eduauto" | "certifyai" | "dukaan-dost";

export type Project = {
  id: ProjectId;
  tag: string;
  title: string;
  pitch: string;
  problem: string;
  solution: string;
  impact: ProjectImpact[];
  tech: string[];
  thumbnail: string;
  thumbnailAlt: string;
  buttonLabel: string;
  githubLink?: string;
  liveLink?: string;
  demoCredentials?: string;
  proprietaryLabel?: string;
  screenshots: ProjectScreenshot[];
};

export const PROJECTS: Project[] = [
  {
    id: "eduauto",
    tag: "SaaS",
    title: "EduAuto",
    pitch: "Multi-tenant academic OS that replaces manual school workflows with automation.",
    problem: "Manual marks entry, attendance registers, and result sharing waste hours every week.",
    solution:
      "A multi-tenant full-stack SaaS with role-based access and an OCR-powered result pipeline with teacher verification.",
    impact: [
      { highlight: "~80% less manual effort", text: "on test result processing" },
      { text: "End-to-end automated pipeline from sheet upload to parent updates" },
      { text: "Multi-tenant architecture built for real school deployments" },
    ],
    tech: ["React", "Node.js", "Express", "Prisma", "OCR", "REST APIs"],
    thumbnail: "/eduautothumbnail.jpg",
    thumbnailAlt: "EduAuto school management SaaS login screen",
    buttonLabel: "Explore System",
    githubLink: "https://github.com/krishmunjal01/EduAuto",
    liveLink: "https://edu-auto.vercel.app/",
    demoCredentials: "Login: testadmin@gmail.com | Pass: testadmin",
    screenshots: [
      { src: "/eduauto/1.png", alt: "EduAuto dashboard overview screen" },
      { src: "/eduauto/2.png", alt: "EduAuto academic workflow interface" },
      { src: "/eduauto/3.png", alt: "EduAuto class and student management view" },
      { src: "/eduauto/4.png", alt: "EduAuto attendance tracking screen" },
      { src: "/eduauto/5.png", alt: "EduAuto result processing pipeline view" },
      { src: "/eduauto/6.png", alt: "EduAuto timetable and scheduling view" },
      { src: "/eduauto/7.png", alt: "EduAuto notifications and leave management screen" },
      { src: "/eduauto/8.png", alt: "EduAuto reporting and audit view" },
    ],
  },
  {
    id: "certifyai",
    tag: "Automation",
    title: "CertifyAI",
    pitch:
      "Automated pipeline that validates, generates, and distributes event certificates at scale.",
    problem: "Manual certificate editing and one-by-one email delivery cause delays and errors.",
    solution:
      "A structured ingestion, validation, template generation, and batch email distribution pipeline used in live events.",
    impact: [
      { highlight: "Used in live IEEE events", text: "for bulk certificate automation" },
      { text: "Catches missing and duplicate participant entries before generation" },
      { text: "Turns hours of manual editing and emailing into minutes" },
    ],
    tech: ["Python", "CSV Validation", "PDF Generation", "Email Automation"],
    thumbnail: "/certifyai.jpg",
    thumbnailAlt: "CertifyAI admin workspace login screen",
    buttonLabel: "Explore System",
    proprietaryLabel: "Internal: IEEE CIS CUSB",
    screenshots: [
      { src: "/certify/1.png", alt: "CertifyAI event automation workflow screen" },
      { src: "/certify/2.png", alt: "CertifyAI participant data ingestion view" },
      { src: "/certify/3.png", alt: "CertifyAI certificate generation interface" },
      { src: "/certify/4.png", alt: "CertifyAI batch distribution summary screen" },
    ],
  },
  {
    id: "dukaan-dost",
    tag: "Automation",
    title: "Dukaan Dost",
    pitch: "Two-sided WhatsApp ordering bot and owner dashboard for small businesses.",
    problem:
      "Small businesses struggle with repetitive WhatsApp queries and unstructured order tracking.",
    solution:
      "A deterministic menu-driven WhatsApp bot paired with an admin dashboard for orders and product demand insights.",
    impact: [
      { highlight: "Instant automated replies", text: "for product browsing and order status" },
      { text: "Structured step-by-step checkout flow right inside WhatsApp" },
      { text: "Tracks order history and top/low-demand products for owners" },
    ],
    tech: ["Node.js", "WhatsApp API", "REST APIs", "Admin Dashboard"],
    thumbnail: "/dukaandostthumbnail.jpg",
    thumbnailAlt: "Dukaan Dost WhatsApp chatbot conversation preview on a smartphone",
    buttonLabel: "View Demo Flow",
    githubLink: "https://github.com/krishmunjal01/Dukaan-Dost",
    screenshots: [
      { src: "/dukaan-dost/1.jpg", alt: "Dukaan Dost welcome menu on WhatsApp" },
      { src: "/dukaan-dost/2.jpg", alt: "Dukaan Dost product browsing flow" },
      { src: "/dukaan-dost/3.jpg", alt: "Dukaan Dost order placement step" },
      { src: "/dukaan-dost/4.jpg", alt: "Dukaan Dost order confirmation message" },
      { src: "/dukaan-dost/5.jpg", alt: "Dukaan Dost offers and support workflow" },
    ],
  },
];

export type FreelanceProject = {
  tag: string;
  title: string;
  problem: string;
  solution: string;
  impact: string[];
  tech: string[];
  link: string;
};

export const OTHER_WORK: FreelanceProject[] = [
  {
    tag: "Web",
    title: "Minoti Memorials NGO Website",
    problem: "NGOs often lack a strong online presence to reach wider audiences.",
    solution: "Designed and developed a responsive website to improve accessibility and outreach.",
    impact: [
      "Improved digital presence for the NGO",
      "Enhanced accessibility and user experience",
      "Enabled better communication with supporters",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://www.minotimemorials.com/",
  },
];
