import { useEffect, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ProjectScreenshot } from "@/data/projects";
import { EASE_EDITORIAL } from "@/lib/motion";

type ImageLightboxProps = {
  open: boolean;
  screenshots: ProjectScreenshot[];
  currentIndex: number;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
};

export function ImageLightbox({
  open,
  screenshots,
  currentIndex,
  onChangeIndex,
  onClose,
}: ImageLightboxProps) {
  const [sizeClass, setSizeClass] = useState("max-h-[82vh] max-w-[min(86vw,1120px)]");

  useEffect(() => {
    if (!open || screenshots.length <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        onChangeIndex(currentIndex === 0 ? screenshots.length - 1 : currentIndex - 1);
      } else if (e.key === "ArrowRight") {
        onChangeIndex(currentIndex === screenshots.length - 1 ? 0 : currentIndex + 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, currentIndex, screenshots.length, onChangeIndex]);

  const current = screenshots[currentIndex];

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (!img.naturalWidth || !img.naturalHeight) return;
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const maxW = Math.min(window.innerWidth * 0.86, 1120);
    const maxH = window.innerHeight * 0.82;
    const boxRatio = maxW / maxH;
    setSizeClass(imgRatio >= boxRatio ? "w-[min(86vw,1120px)] h-auto" : "h-[82vh] w-auto");
  };

  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-2xl" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="pointer-events-auto fixed inset-0 z-[101] flex items-center justify-center p-4 outline-none md:p-10"
          onClick={onClose}
        >
          <DialogPrimitive.Title className="sr-only">
            {current
              ? `Screenshot ${currentIndex + 1} of ${screenshots.length}: ${current.alt}`
              : "Fullscreen screenshot preview"}
          </DialogPrimitive.Title>

          <button
            type="button"
            aria-label="Close fullscreen preview"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="absolute right-4 top-4 z-[102] cursor-pointer rounded-full border border-border bg-card p-3 text-foreground shadow-sm transition-all hover:scale-105 hover:bg-secondary md:right-8 md:top-8"
          >
            <X className="h-5 w-5" />
          </button>

          {current && (
            <motion.img
              key={`lb-${current.src}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
              src={current.src}
              alt={current.alt}
              onLoad={handleImageLoad}
              onClick={(e) => e.stopPropagation()}
              className={`${sizeClass} max-h-[82vh] max-w-[min(86vw,1120px)] rounded-xl object-contain shadow-2xl`}
            />
          )}

          {screenshots.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous screenshot"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex(currentIndex === 0 ? screenshots.length - 1 : currentIndex - 1);
                }}
                className="absolute left-3 top-1/2 z-[102] -translate-y-1/2 cursor-pointer rounded-full border border-border bg-card p-2.5 text-foreground shadow-sm transition-all hover:scale-105 hover:bg-secondary md:left-6 md:p-3.5"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next screenshot"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex(currentIndex === screenshots.length - 1 ? 0 : currentIndex + 1);
                }}
                className="absolute right-3 top-1/2 z-[102] -translate-y-1/2 cursor-pointer rounded-full border border-border bg-card p-2.5 text-foreground shadow-sm transition-all hover:scale-105 hover:bg-secondary md:right-6 md:p-3.5"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
