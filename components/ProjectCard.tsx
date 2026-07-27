import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import Reveal from "./Reveal";

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <Reveal delay={Math.min(index * 0.06, 0.3)}>
      <Link
        href={`/work/${project.slug}`}
        className="group block rounded-xl2 border border-line bg-white overflow-hidden hover:shadow-[0_20px_60px_-30px_rgba(21,22,26,0.25)] transition-shadow duration-300"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-sand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={`${project.title} case study cover`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>

        <div className="p-6 md:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-muted mb-2">
                {project.category}
              </p>
              <h3 className="font-display text-xl md:text-2xl font-semibold text-ink">
                {project.title}
              </h3>
            </div>
            <ArrowUpRight
              className="mt-1 h-5 w-5 shrink-0 text-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
              strokeWidth={1.75}
            />
          </div>
          <p className="mt-3 text-sm text-muted leading-relaxed line-clamp-2">
            {project.summary}
          </p>
        </div>
      </Link>
    </Reveal>
  );
}
