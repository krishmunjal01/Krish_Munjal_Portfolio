import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { ClientWork } from "@/components/sections/ClientWork";
import { ExperienceRecognition } from "@/components/sections/ExperienceRecognition";
import { Research } from "@/components/sections/Research";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <Navbar />
      <main id="main-content">
        <Hero />
        <Projects />
        <ClientWork />
        <ExperienceRecognition />
        <Research />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
