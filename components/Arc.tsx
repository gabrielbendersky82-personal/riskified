import { content } from "@/data/content";
import Reveal from "./Reveal";

const tones = ["card-cool", "card-warm", "card-dark"];

/**
 * The career-as-proof section: three tonal cards that reframe the candidate's
 * arc as direct evidence for the target role. Copy comes from content.arc.
 */
export default function Arc() {
  const { arc } = content;
  const acts = arc.acts;
  return (
    <section id="arc" className="px-6 py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-content">
        <div className="mb-10 flex items-end justify-between gap-6">
          <h2 className="max-w-[16ch] text-3xl font-light leading-[1.06] tracking-tight sm:text-4xl lg:text-5xl">
            {arc.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {acts.map((act, i) => {
            const dark = i === acts.length - 1;
            return (
              <Reveal key={i} delay={i * 70}>
                <article
                  className={`group relative flex h-full min-h-[30rem] flex-col overflow-hidden rounded-[22px] p-7 text-[color:var(--on-card)] ${tones[i] ?? "card-dark"}`}
                >
                  {dark && (
                    <>
                      <span
                        aria-hidden
                        className="card-texture pointer-events-none absolute inset-0"
                      />
                      <svg
                        aria-hidden
                        className="venn pointer-events-none absolute bottom-16 right-7 h-20 w-32 opacity-80"
                        viewBox="0 0 128 80"
                      >
                        <circle cx="52" cy="40" r="30" />
                        <circle cx="76" cy="40" r="30" />
                      </svg>
                    </>
                  )}

                  <div className="relative flex items-start justify-between gap-3">
                    <span className="text-sm text-[color:var(--on-card-dim)]">
                      {act.period}
                    </span>
                    <span
                      aria-hidden
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/35 text-base transition-colors group-hover:bg-white group-hover:text-[#111]"
                    >
                      ↗
                    </span>
                  </div>

                  <h3 className="relative mt-5 max-w-[15ch] text-2xl font-light leading-[1.14] tracking-tight">
                    {act.title}
                  </h3>
                  <p className="relative mt-3 max-w-[26ch] text-[15px] font-light text-[color:var(--on-card-dim)]">
                    {act.argument}
                  </p>
                  <div className="relative mt-auto pt-6 text-sm text-[color:var(--on-card-dim)]">
                    {act.label}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={200}>
          <p className="mt-10 max-w-3xl text-xl font-light leading-relaxed text-muted sm:text-2xl">
            {arc.closing}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
