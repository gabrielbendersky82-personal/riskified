import { content } from "@/data/content";
import AskEngine from "./AskEngine";

export default function Ask() {
  const { heading, blurb } = content.ask;
  return (
    <section id="ask" className="px-6 py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-content">
        <h2 className="max-w-[20ch] text-3xl font-light leading-tight tracking-tight sm:text-4xl">
          {heading}
        </h2>
        <p className="mt-4 max-w-xl text-lg font-light text-muted">{blurb}</p>
        <div className="mt-8 max-w-3xl">
          <AskEngine />
        </div>
      </div>
    </section>
  );
}
