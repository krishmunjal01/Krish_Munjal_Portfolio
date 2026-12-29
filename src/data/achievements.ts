export type Achievement = {
  title: string;
  detail: string;
  tier: "primary" | "supporting";
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "1st Prize, Graviton 2026",
    detail: "CGC University · ₹75,000 team prize (NetSense)",
    tier: "primary",
  },
  {
    title: "Top 5, Code Yudh 2026",
    detail: "Chandigarh University (Urban Eye)",
    tier: "primary",
  },
  {
    title: "Zenith Volunteer Award",
    detail: "IEEE CUSB · May 2026",
    tier: "primary",
  },
  {
    title: "Oracle OCI Certifications",
    detail: "Generative AI Professional (Oct 2025) & AI Foundations Associate (Sep 2025)",
    tier: "primary",
  },
  {
    title: "State-Level OpenAI Buildathon",
    detail: "Qualifier · Selected with Dukaan Dost",
    tier: "supporting",
  },
  {
    title: "IEEE Delhi Section Outstanding Student Volunteer",
    detail: "2026 Award Nomination",
    tier: "supporting",
  },
];
