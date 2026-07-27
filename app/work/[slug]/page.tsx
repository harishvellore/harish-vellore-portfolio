import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Lock } from "lucide-react";
import { projects, getProjectBySlug } from "@/lib/projects";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return {};
  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
  };
}

export default function CaseStudyPage({ params }: Props) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const otherProjects = projects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 2);

  return (
    <>
      <section className="pt-40 pb-16 md:pt-52 md:pb-20">
        <div className="container-content">
          <Reveal>
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              Back to case studies
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="mt-8">
            <p className="text-sm uppercase tracking-[0.2em] text-muted mb-6">
              {project.category}
            </p>
            <h1 className="font-display text-4xl md:text-6xl font-semibold tracking-tight text-balance max-w-3xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted leading-relaxed">
              {project.summary}
            </p>
          </Reveal>

          <Reveal delay={0.16} className="mt-10">
            <div className="flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-8">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-muted mb-1">
                  Client
                </p>
                <p className="text-ink font-medium">{project.client}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-muted mb-1">
                  Role
                </p>
                <p className="text-ink font-medium">{project.role}</p>
              </div>
              {project.year && (
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-muted mb-1">
                    Year
                  </p>
                  <p className="text-ink font-medium">{project.year}</p>
                </div>
              )}
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-muted mb-1">
                  Tools
                </p>
                <p className="text-ink font-medium">{project.tags.join(", ")}</p>
              </div>
            </div>
          </Reveal>

          {project.confidential && (
            <Reveal delay={0.2} className="mt-8">
              <div className="flex items-start gap-3 rounded-xl2 border border-line bg-sand/50 p-5">
                <Lock className="h-5 w-5 mt-0.5 shrink-0 text-muted" strokeWidth={1.75} />
                <p className="text-sm text-muted leading-relaxed">
                  This project is covered by an active NDA, so details here are
                  intentionally kept high-level. Ask me directly for the full
                  story.
                </p>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="pb-8">
        <div className="container-content">
          <Reveal>
            <div className="aspect-[16/9] w-full overflow-hidden rounded-xl2 border border-line bg-sand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={`${project.title} cover image`}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24 border-t border-line">
        <div className="container-content grid gap-12 md:grid-cols-3 md:gap-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.16em] text-muted mb-3">
              Challenge
            </p>
            <p className="text-ink leading-relaxed">{project.challenge}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-xs uppercase tracking-[0.16em] text-muted mb-3">
              Solution
            </p>
            <p className="text-ink leading-relaxed">{project.solution}</p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="text-xs uppercase tracking-[0.16em] text-muted mb-3">
              Outcome
            </p>
            <p className="text-ink leading-relaxed">{project.outcome}</p>
          </Reveal>
        </div>

        <div className="container-content mt-14">
          <Reveal>
            <div className="rounded-xl2 border border-line bg-accentSoft/60 p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.16em] text-accent mb-3">
                Impact
              </p>
              <p className="text-ink leading-relaxed">{project.impact}</p>
            </div>
          </Reveal>
        </div>

        {project.externalLink && (
          <div className="container-content mt-10">
            <Reveal>
              <a
                href={project.externalLink.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-paper text-sm font-medium hover:bg-accent transition-colors"
              >
                {project.externalLink.label}
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </Reveal>
          </div>
        )}
      </section>

      {otherProjects.length > 0 && (
        <section className="py-16 md:py-24 border-t border-line bg-sand/40">
          <div className="container-content">
            <Reveal>
              <p className="text-sm uppercase tracking-[0.2em] text-muted mb-8">
                You may also like
              </p>
            </Reveal>
            <div className="grid gap-8 sm:grid-cols-2">
              {otherProjects.map((p, i) => (
                <Reveal key={p.slug} delay={Math.min(i * 0.08, 0.2)}>
                  <Link
                    href={`/work/${p.slug}`}
                    className="group flex items-center justify-between border-b border-line pb-4 hover:text-accent transition-colors"
                  >
                    <span className="font-display text-xl font-semibold">
                      {p.title}
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 text-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      strokeWidth={1.75}
                    />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  );
}
