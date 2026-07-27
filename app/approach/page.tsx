import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import { process, site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Approach — ${site.name}`,
  description:
    "A clear, repeatable design process — from discovery through launch and iteration.",
};

const principles = [
  {
    title: "Strategic Design",
    description:
      "Every design decision should trace back to a business or user outcome. If it doesn't, it's decoration, not design.",
  },
  {
    title: "User-Centric Design",
    description:
      "Research and usability testing aren't a phase — they're a habit that runs through the whole project, not just the start.",
  },
  {
    title: "Scalable Systems",
    description:
      "Patterns and components should hold up as a product grows across teams, not just for the first release.",
  },
  {
    title: "Collaborative Leadership",
    description:
      "The best design happens when engineering, product, and research are aligned early — not brought in after the mockups are done.",
  },
];

export default function ApproachPage() {
  return (
    <>
      <section className="pt-40 pb-20 md:pt-52 md:pb-28">
        <div className="container-content">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.2em] text-muted mb-6">
              Approach
            </p>
            <h1 className="font-display text-4xl md:text-6xl font-semibold tracking-tight text-balance max-w-3xl">
              Outcomes by design, not by accident.
            </h1>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 max-w-2xl">
            <p className="text-lg text-muted leading-relaxed">
              Innovation requires more than just ideas — it needs clear
              outcomes and repeatable systems. Here&apos;s the process I run
              on every project, adjusted for scale and constraints.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28 border-t border-line">
        <div className="container-content">
          <div className="space-y-16 md:space-y-24">
            {process.map((step, i) => (
              <Reveal key={step.step} delay={Math.min(i * 0.06, 0.24)}>
                <div className="grid md:grid-cols-12 gap-6 md:gap-10 items-start">
                  <div className="md:col-span-2">
                    <p className="font-display text-4xl md:text-5xl font-semibold text-line">
                      {step.step}
                    </p>
                  </div>
                  <div className="md:col-span-10 border-t border-line pt-6 md:pt-0 md:border-t-0">
                    <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink">
                      {step.title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-muted leading-relaxed text-lg">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 border-t border-line bg-sand/40">
        <div className="container-content">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.2em] text-muted mb-4">
              Principles
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight max-w-xl text-balance">
              How I help teams win
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {principles.map((item, i) => (
              <Reveal key={item.title} delay={Math.min(i * 0.06, 0.24)}>
                <h3 className="font-display text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed max-w-md">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
