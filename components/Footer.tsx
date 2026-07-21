import { content } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-12 lg:px-8">
      <div className="mx-auto flex max-w-content flex-col items-start justify-between gap-6 sm:flex-row">
        <div className="max-w-xl">
          <p className="text-sm font-light leading-relaxed text-faint">
            {content.footer.disclaimer}
          </p>
          <p className="mt-2 text-sm font-light text-faint">
            © {new Date().getFullYear()} {content.name}
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm font-light text-muted">
          <a
            href={`mailto:${content.email}`}
            className="transition-colors hover:text-fg"
          >
            Email
          </a>
          <a
            href={content.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-fg"
          >
            LinkedIn
          </a>
          <a
            href={content.portfolio}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-fg"
          >
            Portfolio
          </a>
        </div>
      </div>
    </footer>
  );
}
