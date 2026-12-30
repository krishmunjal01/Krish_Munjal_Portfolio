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
    bullets: [
      "Built and run the branch's public portal and internal operating system supporting 1,559 accounts across 12 hierarchical roles.",
      "Own technical delivery across live event QR check-ins, automated CertifyAI certificate pipelines, and database access policies.",
    ],
  },
  {
    role: "Tech Lead",
    org: "IEEE Computational Intelligence Society, CUSB",
    period: "Apr 2026 - Sep 2026",
    bullets: [
      "Managed event registration workflows and rolled out CertifyAI for automated chapter certificate issuance.",
      "Contributed to ieeeciscusb.site alongside the chapter webmaster before stepping up as branch Webmaster.",
    ],
  },
  {
    role: "Freelance Web Developer",
    org: "Independent",
    period: "2025 - Present",
    bullets: [
      "Designed, built, and deployed live websites for Minoti Memorials and Universal Educational & Charitable Trust from initial structure through launch.",
    ],
  },
];
