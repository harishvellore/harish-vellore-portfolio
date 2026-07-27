import Link from "next/link";
import { process } from "@/lib/site";
import Reveal from "./Reveal";

export default function ProcessTeaser() {
  const preview = process.slice(0, 4);

  return (
    <section className="py-24 md:py-32 border-t border-line">
      <div className="container-content">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.2em] text-muted mb-4">
              Process
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight max-w-xl text-balance">
              From ideas into impact
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/approach"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink border-b border-ink pb-0.5 hover:text-accent hover:border-accent transition-colors"
            >
              See the full approach →
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {preview.map((step, i) => (
            <Reveal key={step.step} delay={Math.min(i * 0.08, 0.3)}>
              <p className="font-display text-sm text-accent font-semibold">
                {step.step}
              </p>
              <h3 className="mt-3 font-display text-lg font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
