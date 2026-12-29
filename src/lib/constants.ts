export const SITE = {
  name: "Krish Munjal",
  brand: "krishmunjal.dev",
  url: "https://krishmunjal.dev",
  title: "Krish Munjal | Software Developer, Full-Stack & Intelligent Systems",
  description:
    "Krish Munjal is a Computer Science Engineering student at Chandigarh University and Webmaster at IEEE CUSB, building full-stack platforms, intelligent systems, and practical automation.",
  ogImage: "https://krishmunjal.dev/og-image.jpg",
  ogImageAlt: "Krish Munjal - Software Developer & IEEE CUSB Webmaster",
  email: "krishmunjal126@gmail.com",
  github: "https://github.com/krishmunjal01",
  linkedin: "https://www.linkedin.com/in/krishmunjal/",
  resumePath: "/Krish_Munjal_Resume.pdf",
  formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || "https://formspree.io/f/xlgyrdrv",
  gaMeasurementId: import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() || "",
} as const;

export const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#research", label: "Research" },
  { href: "#skills", label: "Skills" },
] as const;
