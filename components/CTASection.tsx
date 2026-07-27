import { site } from "@/lib/site";
import Reveal from "./Reveal";

export default function CTASection() {
  return (
    <section className="py-24 md:py-36 border-t border-line">
      <div className="container-content text-center">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-muted mb-6">
            Let&apos;s work together
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight text-balance max-w-3xl mx-auto">
            Ready to make it real?
          </h2>
          <p className="mt-6 max-w-xl mx-auto text-lg text-muted">
            Let&apos;s create designs that connect — and deliver results that
            speak for themselves.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <a
            href={`mailto:${site.email}`}
            className="mt-10 inline-flex items-center gap-2 px-8 py-4 rounded-full bg-ink text-paper text-base font-medium hover:bg-accent transition-colors"
          >
            {site.email}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
