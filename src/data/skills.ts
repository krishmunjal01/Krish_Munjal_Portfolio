export type CapabilityItem = {
  title: string;
  desc: string;
  icon: "sparkles" | "layers" | "workflow";
};

export const CAPABILITIES: CapabilityItem[] = [
  {
    title: "AI Automation Systems",
    desc: "Pipelines that replace repetitive manual workflows with reliable software.",
    icon: "sparkles",
  },
  {
    title: "SaaS Products",
    desc: "Multi-tenant, role-based full-stack tools shipped for real users.",
    icon: "layers",
  },
  {
    title: "Workflow Optimization",
    desc: "Operational tools and dashboards that help small teams move faster.",
    icon: "workflow",
  },
];

export type SkillGroup = {
  label: string;
  items: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "C / C++"],
  },
  {
    label: "Web & Backend",
    items: ["React", "Node.js", "Express", "Prisma", "REST APIs"],
  },
  {
    label: "AI, Tools & Cloud",
    items: ["OpenAI API", "OCR Pipelines", "WhatsApp API", "Firebase", "Git"],
  },
];
