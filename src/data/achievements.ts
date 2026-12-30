export type Achievement = {
  title: string;
  detail: string;
  date: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  scope: string;
  verifyUrl: string;
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "1st Prize, Graviton",
    detail: "CGC University · ₹75,000 team prize · NetSense",
    date: "2026",
  },
  {
    title: "Top 5 Finalist, Code Yudh",
    detail: "Chandigarh University · Urban Eye",
    date: "2026",
  },
  {
    title: "State-Level OpenAI Buildathon",
    detail: "State qualifier · Selected with Dukaan Dost",
    date: "Nov 2025",
  },
  {
    title: "Zenith Volunteer Award",
    detail: "IEEE CUSB · Branch service recognition",
    date: "May 2026",
  },
  {
    title: "IEEE Delhi Section",
    detail: "Nominee · Outstanding Student Volunteer Award",
    date: "2026",
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "OCI Generative AI Professional",
    issuer: "Oracle Cloud Infrastructure",
    date: "Oct 2025",
    scope:
      "Validates applied work with large language models, RAG workflows, and OCI Generative AI services.",
    verifyUrl:
      "https://catalog-education.oracle.com/pls/certview/sharebadge?id=EB7E920BC1C7DB5753DB16D7BFFC227491DE9CAE60021F51B86BB476CDBE47A6",
  },
  {
    title: "OCI AI Foundations Associate",
    issuer: "Oracle Cloud Infrastructure",
    date: "Sep 2025",
    scope:
      "Covers machine learning, deep learning, and foundational AI systems across Oracle Cloud.",
    verifyUrl:
      "https://catalog-education.oracle.com/pls/certview/sharebadge?id=6EDDE6FAC96B2AC4027FEA7FD051E1A9E9166901149F033296AA7D9F9D755D98",
  },
];
