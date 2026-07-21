import { content } from "@/data/content";
import Reveal from "./Reveal";

export default function Contact() {
  const { contact } = content;
  return (
    <section id="contact" className="px-6 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-content">
        <Reveal>
          <h2 className="max-w-[16ch] text-4xl font-light leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            {contact.heading}
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <p className="mt-6 max-w-xl text-lg font-light leading-relaxed text-muted">
            {contact.blurb}
          </p>
        </Reveal>

        <Reveal delay={140}>
          <a
            href={`mailto:${content.email}`}
            className="mt-8 inline-block text-2xl font-light tracking-tight text-muted transition-colors hover:text-fg sm:text-3xl"
          >
            {content.email}
          </a>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${content.email}`}
              className="rounded-full bg-btn px-6 py-3 text-[15px] text-btn-ink transition hover:opacity-90"
            >
              Get in touch
            </a>
            <a
              href={content.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-line-strong px-6 py-3 text-[15px] text-fg transition-colors hover:border-fg"
            >
              LinkedIn
            </a>
            <a
              href={content.portfolio}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-line-strong px-6 py-3 text-[15px] text-fg transition-colors hover:border-fg"
            >
              Full portfolio
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
