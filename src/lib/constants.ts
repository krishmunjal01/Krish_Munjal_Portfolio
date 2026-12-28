export const SITE = {
  name: "Krish Munjal",
  brand: "krishmunjal.dev",
  url: "https://krishmunjal.dev",
  title: "Krish Munjal | Building AI systems that give you your time back.",
  description:
    "Krish Munjal is a software engineer and product builder from India building AI-powered automation systems, SaaS products, and workflow tools.",
  ogImage: "https://krishmunjal.dev/og-image.jpg",
  ogImageAlt: "Krish Munjal - Software Engineer & Product Builder",
  email: "krishmunjal126@gmail.com",
  github: "https://github.com/krishmunjal01",
  linkedin: "https://www.linkedin.com/in/krishmunjal/",
  formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || "https://formspree.io/f/xlgyrdrv",
  gaMeasurementId: import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() || "",
} as const;

export const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#build", label: "Build" },
  { href: "#skills", label: "Skills" },
  { href: "#achievements", label: "Recognition" },
  { href: "#contact", label: "Contact" },
] as const;
