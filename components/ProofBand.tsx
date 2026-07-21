import { content } from "@/data/content";
import Reveal from "./Reveal";

export default function ProofBand() {
  const { proof } = content;
  return (
    <section className="px-6 py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-content">
        <Reveal>
          <div className="panel-grad rounded-[28px] px-8 py-14 sm:px-12">
            <div className="grid grid-cols-2 gap-y-10 gap-x-6 lg:grid-cols-4">
              {proof.stats.map((stat, i) => (
                <div key={i}>
                  <p className="text-5xl font-light tracking-tight tabular-nums text-fg sm:text-6xl">
                    {stat.value}
                  </p>
                  <p className="mt-3 max-w-[22ch] text-[15px] font-light leading-snug text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-12 text-sm font-light text-faint">
              {proof.footnote}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
