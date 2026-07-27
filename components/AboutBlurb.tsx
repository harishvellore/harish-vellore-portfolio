import Link from "next/link";
import Reveal from "./Reveal";
import { stats } from "@/lib/site";

export default function AboutBlurb() {
  return (
    <section className="py-24 md:py-32 border-t border-line">
      <div className="container-content grid md:grid-cols-12 gap-10 md:gap-16">
        <div className="md:col-span-7">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.2em] text-muted mb-4">
              About
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-balance max-w-xl">
              Design that works beyond the screen
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="mt-6 max-w-xl">
            <p className="text-lg text-muted leading-relaxed">
              I&apos;m a multidisciplinary UX Design Leader who has spent the
              last decade inside large-scale consumer products at AT&amp;T,
              alongside fintech and utilities work for Chase and independent
              case studies. I care about the unglamorous parts of the
              craft — support-cost reduction, accessibility, and
              conversion — as much as the interface itself.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink border-b border-ink pb-0.5 hover:text-accent hover:border-accent transition-colors"
            >
              More about my background →
            </Link>
          </Reveal>
        </div>

        <div className="md:col-span-5 grid grid-cols-3 md:grid-cols-1 gap-8 md:gap-6 content-start">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={0.1 + i * 0.08}>
              <div className="border-t border-line pt-4">
                <p className="font-display text-3xl md:text-4xl font-semibold text-ink">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-muted">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
