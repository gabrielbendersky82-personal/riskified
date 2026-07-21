import { content } from "@/data/content";
import Reveal from "./Reveal";

export default function FitMap() {
  const { fitMap } = content;
  return (
    <section id="role" className="px-6 py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-content">
        <div className="grid gap-6 md:grid-cols-2 md:gap-16">
          <Reveal>
            <h2 className="text-3xl font-light leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
              {fitMap.heading}
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <div className="max-w-xl text-lg font-light text-muted">
              {fitMap.intro.map((para, i) => (
                <p key={i} className={i > 0 ? "mt-4" : ""}>
                  {para}
                </p>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 border-t border-line">
          {fitMap.rows.map((row, i) => (
            <Reveal key={i} delay={i * 40}>
              <div className="grid grid-cols-1 gap-2 border-b border-line py-8 md:grid-cols-[1fr_1.15fr] md:gap-16">
                <p className="text-xl font-light leading-snug tracking-tight text-fg sm:text-2xl">
                  {row.requirement}
                </p>
                <p className="text-lg font-light leading-relaxed text-muted">
                  {row.evidence}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
