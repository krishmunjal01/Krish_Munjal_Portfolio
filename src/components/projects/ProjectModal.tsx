import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Code2, Lock, Maximize2 } from "lucide-react";
import type { Project } from "@/data/projects";
import Magnetic from "@/components/Magnetic";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { ImageLightbox } from "./ImageLightbox";
import { IEEECusbCaseStudy } from "./modals/IEEECusbCaseStudy";
import { NetSenseCaseStudy } from "./modals/NetSenseCaseStudy";
import { UrbanEyeCaseStudy } from "./modals/UrbanEyeCaseStudy";
import { EduAutoCaseStudy } from "./modals/EduAutoCaseStudy";
import { CertifyAICaseStudy } from "./modals/CertifyAICaseStudy";
import { DukaanDostCaseStudy } from "./modals/DukaanDostCaseStudy";

function renderCaseStudy(projectId: Project["id"]) {
  switch (projectId) {
    case "ieee-cusb":
      return <IEEECusbCaseStudy />;
    case "netsense":
      return <NetSenseCaseStudy />;
    case "urban-eye":
      return <UrbanEyeCaseStudy />;
    case "eduauto":
      return <EduAutoCaseStudy />;
    case "certifyai":
      return <CertifyAICaseStudy />;
    case "dukaan-dost":
      return <DukaanDostCaseStudy />;
  }
}

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const [currentImage, setCurrentImage] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    setCurrentImage(0);
    setIsLightboxOpen(false);
  }, [project?.id]);

  const screenshots = project?.screenshots ?? [];

  useEffect(() => {
    if (!project || isLightboxOpen || screenshots.length <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setCurrentImage((p) => (p === 0 ? screenshots.length - 1 : p - 1));
      } else if (e.key === "ArrowRight") {
        setCurrentImage((p) => (p === screenshots.length - 1 ? 0 : p + 1));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, isLightboxOpen, screenshots.length]);

  return (
    <>
      <Dialog
        open={Boolean(project)}
        onOpenChange={(open) => {
          if (!open && !isLightboxOpen) onClose();
        }}
      >
        <DialogContent
          onEscapeKeyDown={(e) => {
            if (isLightboxOpen) {
              e.preventDefault();
              setIsLightboxOpen(false);
            }
          }}
          onPointerDownOutside={(e) => {
            if (isLightboxOpen) e.preventDefault();
          }}
          onInteractOutside={(e) => {
            if (isLightboxOpen) e.preventDefault();
          }}
          className="flex max-h-[90vh] w-[calc(100%-2rem)] max-w-5xl flex-col gap-0 overflow-hidden rounded-3xl p-0 sm:rounded-3xl"
        >
          {project && (
            <>
              <DialogHeader className="border-b border-border bg-card/95 px-6 py-4 pr-14 text-left backdrop-blur">
                <div className="flex flex-wrap items-center gap-2.5">
                  {!["ieee-cusb", "netsense", "eduauto", "urban-eye"].includes(project.id) && (
                    <>
                      <span className="rounded-full border border-border bg-secondary/70 px-3 py-0.5 text-xs font-medium text-muted-foreground">
                        {project.tag}
                      </span>
                      <span className="rounded-full border border-primary/25 bg-primary/10 px-3 py-0.5 text-xs font-medium text-foreground/85">
                        {project.ownership}
                      </span>
                    </>
                  )}
                  <DialogTitle className="text-xl font-bold tracking-tight">
                    {project.title}
                  </DialogTitle>
                </div>
                <DialogDescription className="pt-1 text-sm text-muted-foreground">
                  {project.pitch}
                </DialogDescription>
                {(project.liveLink || project.githubLink) && (
                  <div className="flex flex-wrap items-center gap-2.5 pt-2.5">
                    {project.liveLink && (
                      <Magnetic>
                        <motion.a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground transition-all hover:brightness-110"
                        >
                          View Project
                        </motion.a>
                      </Magnetic>
                    )}
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
                      >
                        <Code2 className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                        View Code
                      </a>
                    )}
                  </div>
                )}
              </DialogHeader>

              <div className="overflow-y-auto p-6 md:p-8">
                {screenshots.length > 0 && screenshots[currentImage] ? (
                  <div className="mb-10 grid gap-6 md:grid-cols-2">
                    <div>
                      <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Screenshots ({currentImage + 1}/{screenshots.length})
                      </div>
                      <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-card/60">
                        <button
                          type="button"
                          onClick={() => setIsLightboxOpen(true)}
                          aria-label={`Open ${screenshots[currentImage].alt} fullscreen`}
                          className="relative block h-full w-full cursor-zoom-in focus-visible:outline-offset-[-2px]"
                        >
                          <motion.img
                            key={screenshots[currentImage].src}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.25 }}
                            src={screenshots[currentImage].src}
                            alt={screenshots[currentImage].alt}
                            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                          <span className="absolute right-2.5 top-2.5 rounded-full border border-border bg-background/85 p-1.5 text-foreground opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </button>

                        {screenshots.length > 1 && (
                          <>
                            <button
                              type="button"
                              aria-label="Previous screenshot"
                              onClick={() =>
                                setCurrentImage((p) => (p === 0 ? screenshots.length - 1 : p - 1))
                              }
                              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-border bg-background/85 p-2 text-foreground opacity-80 backdrop-blur transition-opacity hover:bg-background md:opacity-0 md:group-hover:opacity-100"
                            >
                              <ChevronLeft className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              aria-label="Next screenshot"
                              onClick={() =>
                                setCurrentImage((p) => (p === screenshots.length - 1 ? 0 : p + 1))
                              }
                              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-border bg-background/85 p-2 text-foreground opacity-80 backdrop-blur transition-opacity hover:bg-background md:opacity-0 md:group-hover:opacity-100"
                            >
                              <ChevronRight className="h-4 w-4" />
                            </button>
                            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-background/80 px-2.5 py-1.5 backdrop-blur">
                              {screenshots.map((shot, idx) => (
                                <button
                                  key={shot.src}
                                  type="button"
                                  aria-label={`View screenshot ${idx + 1}: ${shot.alt}`}
                                  aria-current={idx === currentImage ? "true" : undefined}
                                  onClick={() => setCurrentImage(idx)}
                                  className={`h-2 w-2 rounded-full transition-colors ${
                                    idx === currentImage
                                      ? "bg-primary"
                                      : "bg-primary/30 hover:bg-primary/60"
                                  }`}
                                />
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    <div>
                      <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Architecture Diagram
                      </div>
                      <div className="flex min-h-[220px] w-full items-center justify-center rounded-2xl border border-border bg-secondary/40">
                        <ArchitectureDiagram projectId={project.id} />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mb-10">
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Architecture Diagram
                    </div>
                    <div className="flex min-h-[220px] w-full items-center justify-center rounded-2xl border border-border bg-secondary/40 px-4 py-6">
                      <ArchitectureDiagram projectId={project.id} />
                    </div>
                  </div>
                )}

                {project.demoCredentials && (
                  <div className="mb-8 flex items-center gap-2.5 rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm text-foreground">
                    <Lock className="h-4 w-4 shrink-0 text-primary-ink" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold text-primary-ink">Demo Credentials:</strong>{" "}
                      {project.demoCredentials}
                    </span>
                  </div>
                )}

                {renderCaseStudy(project.id)}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <ImageLightbox
        open={isLightboxOpen}
        screenshots={screenshots}
        currentIndex={currentImage}
        onChangeIndex={setCurrentImage}
        onClose={() => setIsLightboxOpen(false)}
      />
    </>
  );
}
