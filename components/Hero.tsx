import { content } from "@/data/content";

export default function Hero() {
  const { hero } = content;
  return (
    <section id="top" className="px-6 pb-16 pt-20 lg:px-8 lg:pb-20 lg:pt-28">
      <div className="mx-auto max-w-content">
        <p className="animate-fade-up text-[15px] text-muted">{hero.eyebrow}</p>

        <h1
          className="animate-fade-up mt-8 max-w-4xl text-5xl font-light leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl"
          style={{ animationDelay: "60ms" }}
        >
          {hero.headlineLead}{" "}
          <span className="text-muted">{hero.headlineAccent}</span>
        </h1>

        <div
          className="animate-fade-up mt-10 flex items-center gap-4"
          style={{ animationDelay: "120ms" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/avatar.svg"
            alt="Gaby Bendersky"
            width={48}
            height={48}
            className="h-12 w-12 rounded-full border border-line bg-surface"
          />
          <p className="text-[15px] leading-snug text-muted">
            <span className="font-medium text-fg">{content.name}</span>
            <br />
            {hero.locationNote}
          </p>
        </div>

        <p
          className="animate-fade-up mt-9 max-w-xl text-xl font-light leading-relaxed text-muted sm:text-2xl"
          style={{ animationDelay: "180ms" }}
        >
          {hero.subhead}
        </p>

        <div
          className="animate-fade-up mt-9 flex flex-wrap gap-3"
          style={{ animationDelay: "240ms" }}
        >
          <a
            href={`mailto:${content.email}`}
            className="rounded-full bg-btn px-6 py-3 text-[15px] text-btn-ink transition hover:opacity-90"
          >
            {hero.ctaPrimary}
          </a>
          <a
            href="#arc"
            className="rounded-full border border-line-strong px-6 py-3 text-[15px] text-fg transition-colors hover:border-fg"
          >
            {hero.ctaSecondary}
          </a>
        </div>
      </div>
    </section>
  );
}
