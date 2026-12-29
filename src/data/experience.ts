export type ExperienceItem = {
  role: string;
  org: string;
  period: string;
  meta?: string;
  bullets: string[];
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Webmaster",
    org: "IEEE Chandigarh University Student Branch",
    period: "Sep 2026 - Present",
    meta: "Executive Team",
    bullets: [
      "Lead engineering and maintenance of the branch's public website and internal operations platform (1,559 active accounts, 12 roles).",
      "Coordinate technical priorities, event workflows, reliability, and platform governance with the Executive Team.",
    ],
  },
  {
    role: "Tech Lead",
    org: "IEEE Computational Intelligence Society, CUSB",
    period: "Apr 2026 - Sep 2026",
    bullets: [
      "Led chapter technical initiatives and digital tooling before being promoted to branch Webmaster.",
      "Coordinated technical planning and event execution alongside chapter officers and volunteers.",
    ],
  },
  {
    role: "Freelance Web Developer",
    org: "Independent",
    period: "2025 - Present",
    bullets: [
      "Delivered live web platforms for Minoti Memorials and Universal Educational & Charitable Trust, handling architecture, development, and deployment.",
    ],
  },
];
