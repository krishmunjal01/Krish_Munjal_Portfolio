export type SkillGroup = {
  label: string;
  items: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "C++", "Java"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "TanStack Start", "Tailwind CSS", "HTML", "CSS", "Framer Motion"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express", "FastAPI", "Nitro", "REST APIs", "WebSockets"],
  },
  {
    label: "Databases & Cloud",
    items: ["PostgreSQL", "Supabase", "SQLite", "Prisma", "Drizzle", "Vercel"],
  },
  {
    label: "AI & Systems",
    items: [
      "Machine Learning",
      "PCA",
      "OCR",
      "YOLO",
      "RAG",
      "Groq",
      "pgvector",
      "Multi-WAN Networking",
    ],
  },
  {
    label: "Tools",
    items: ["Git", "GitHub", "Postman", "PowerShell", "Zod", "React Hook Form", "Vitest"],
  },
];
