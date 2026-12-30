export type SkillGroup = {
  label: string;
  items: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "C++", "C", "Java", "SQL"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "TanStack Start", "Tailwind CSS", "Deck.gl"],
  },
  {
    label: "Backend & Realtime",
    items: ["Node.js", "Express", "FastAPI", "WebSockets"],
  },
  {
    label: "Data & Cloud",
    items: ["PostgreSQL", "Supabase", "pgvector", "Prisma", "Drizzle", "Vercel"],
  },
  {
    label: "AI, Data & Engineering",
    items: ["XGBoost", "SVM", "YOLOv8", "OCR", "RAG", "Pandas", "Git", "Vitest"],
  },
];
