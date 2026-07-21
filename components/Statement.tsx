import { content } from "@/data/content";
import Reveal from "./Reveal";

/**
 * The "statement" beat: a large, thin sentence that fades from full ink to
 * light grey down its lines, with a couple of key words held solid. Echoes the
 * target company's public thesis, in the candidate's own words. All copy comes
 * from content.statement.segments — solid:true keeps a word at full ink.
 */
export default function Statement() {
  const { segments } = content.statement;
  return (
    <section className="px-6 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-content">
        <Reveal>
          <p className="fade-text max-w-4xl text-3xl font-light leading-[1.28] tracking-tight sm:text-4xl lg:text-5xl">
            {segments.map((seg, i) =>
              seg.solid ? (
                <span key={i} className="solid">
                  {seg.text}
                </span>
              ) : (
                <span key={i}>{seg.text}</span>
              )
            )}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
