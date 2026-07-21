import { content } from "@/data/content";
import Reveal from "./Reveal";

export default function Approach() {
  const { approach } = content;
  return (
    <section id="approach" className="px-6 py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-content">
        <div className="grid gap-6 md:grid-cols-2 md:gap-16">
          <Reveal>
            <h2 className="text-3xl font-light leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
              {approach.heading}
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-xl text-lg font-light text-muted">
              {approach.intro}
            </p>
          </Reveal>
        </div>

        <div className="mt-12 border-t border-line">
          {approach.cards.map((card, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="grid grid-cols-1 gap-2 border-b border-line py-8 md:grid-cols-[0.9fr_1.4fr] md:gap-16">
                <h3 className="text-xl font-light leading-snug tracking-tight text-fg sm:text-2xl">
                  {card.title}
                </h3>
                <p className="text-lg font-light leading-relaxed text-muted">
                  {card.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-10 max-w-3xl text-lg font-light leading-relaxed text-muted">
            {approach.closingLine}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
