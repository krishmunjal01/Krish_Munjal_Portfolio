import { ContactModal } from "@/components/ContactModal";
import { SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
        <div className="flex items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-xs font-bold text-primary">
            KM
          </span>
          <span suppressHydrationWarning>
            © {new Date().getFullYear()} {SITE.name}
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-5">
          <a
            href={SITE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline transition-colors hover:text-foreground"
          >
            Resume
          </a>
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
          <ContactModal>
            <button
              type="button"
              className="link-underline transition-colors hover:text-foreground"
            >
              Email
            </button>
          </ContactModal>
        </div>
      </div>
    </footer>
  );
}
