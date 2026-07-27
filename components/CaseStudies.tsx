import { projects } from "@/lib/projects";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

export default function CaseStudies() {
  return (
    <section id="work" className="py-24 md:py-32 border-t border-line scroll-mt-20">
      <div className="container-content">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-muted mb-4">
            Case Studies
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight max-w-2xl text-balance">
            Results that speak
          </h2>
          <p className="mt-4 max-w-xl text-lg text-muted">
            A selection of enterprise, fintech, and independent work — spanning
            research, interaction design, and full end-to-end UX.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
