import { expertise } from "@/lib/site";
import Reveal from "./Reveal";

export default function ExpertiseGrid() {
  return (
    <section className="py-24 md:py-32 border-t border-line bg-sand/40">
      <div className="container-content">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-muted mb-4">
            Expertise
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight max-w-2xl text-balance">
            How I help teams win
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3 rounded-xl2 overflow-hidden">
          {expertise.map((item, i) => (
            <Reveal
              key={item.title}
              delay={Math.min(i * 0.05, 0.25)}
              className="bg-paper p-8 h-full"
            >
              <h3 className="font-display text-lg font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
