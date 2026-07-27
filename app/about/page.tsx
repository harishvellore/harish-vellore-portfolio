import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import { site, expertise } from "@/lib/site";

export const metadata: Metadata = {
  title: `About — ${site.name}`,
  description: site.description,
};

const timeline = [
  {
    period: "AT&T",
    role: "UX Designer / UX Design Leader",
    detail:
      "Led research and interaction design across My AT&T, the device-upgrade purchase flow, and the Safe Connections safety program — designing for one of the largest customer-facing apps in telecom.",
  },
  {
    period: "Chase",
    role: "UX Designer",
    detail:
      "Designed the MYHome savings calculator, turning mortgage-planning anxiety into a clear, milestone-based savings plan for prospective homebuyers.",
  },
  {
    period: "Independent case studies",
    role: "UX/UI Designer",
    detail:
      "Self-directed end-to-end work — including the Water Mobile Application — covering the full process from research through final UI, published on Behance.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="pt-40 pb-20 md:pt-52 md:pb-28">
        <div className="container-content">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.2em] text-muted mb-6">
              About
            </p>
            <h1 className="font-display text-4xl md:text-6xl font-semibold tracking-tight text-balance max-w-3xl">
              I design for the moments users actually feel.
            </h1>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 max-w-2xl">
            <p className="text-lg text-muted leading-relaxed">
              {site.description}
            </p>
            <p className="mt-5 text-lg text-muted leading-relaxed">
              My background spans large-scale consumer telecom products,
              fintech, and independent case study work — but the common
              thread is the same: start from real research, design for the
              specific friction a customer is feeling, and stay involved
              through to launch.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-4">
            <a
              href={site.social.resume}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-full bg-ink text-paper text-sm font-medium hover:bg-accent transition-colors"
            >
              View résumé
            </a>
            <a
              href={site.social.behance}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-full border border-line text-sm font-medium text-ink hover:border-ink transition-colors"
            >
              Behance
            </a>
            <a
              href={site.social.vimeo}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-full border border-line text-sm font-medium text-ink hover:border-ink transition-colors"
            >
              Vimeo
            </a>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28 border-t border-line">
        <div className="container-content">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.2em] text-muted mb-4">
              Background
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight max-w-xl text-balance">
              Where I&apos;ve worked
            </h2>
          </Reveal>

          <div className="mt-14 space-y-10">
            {timeline.map((item, i) => (
              <Reveal key={item.period} delay={Math.min(i * 0.08, 0.24)}>
                <div className="grid md:grid-cols-12 gap-4 md:gap-8 border-t border-line pt-8">
                  <div className="md:col-span-3">
                    <p className="font-display text-xl font-semibold text-ink">
                      {item.period}
                    </p>
                    <p className="mt-1 text-sm text-muted">{item.role}</p>
                  </div>
                  <div className="md:col-span-9">
                    <p className="text-muted leading-relaxed max-w-2xl">
                      {item.detail}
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
              Skills
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight max-w-xl text-balance">
              What I bring to a team
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map((item, i) => (
              <Reveal key={item.title} delay={Math.min(i * 0.05, 0.25)}>
                <h3 className="font-display text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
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
