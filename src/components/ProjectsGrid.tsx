import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Pill, Reveal, goMore } from "./ui";
import { portfolioProjects } from "@/data/portfolio";
import type { PortfolioProject } from "@/data/portfolio";

// Home shows four equal projects. CivicOS and the rest live on the More page.
const homeProjects = portfolioProjects
  .filter((p) => p.priority === "featured" && p.title !== "CivicOS")
  .slice(0, 4);

function ProjectRow({ project, index }: { project: PortfolioProject; index: number }) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <Reveal>
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} on GitHub`}
        className="group grid gap-4 border-b border-line py-8 transition-colors duration-300 ease-fluid hover:bg-paper-2/70 md:grid-cols-[88px_1fr_1.15fr_auto] md:items-baseline md:gap-8 md:px-4 md:py-10"
      >
        <div className="flex items-baseline gap-3 md:block">
          <span className="font-mono text-[12px] tracking-[0.14em] text-mute">{num}</span>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute md:mt-1.5">
            {project.category}
          </p>
        </div>

        <div>
          <h3 className="font-display text-[26px] font-semibold leading-[1.1] tracking-[-0.025em] text-ink transition-colors duration-300 group-hover:text-accent md:text-[32px]">
            {project.title}
          </h3>
          <p className="mt-2.5 text-[13px] text-mute">
            {project.tags.join(" · ")}
          </p>
        </div>

        <p className="text-[15px] leading-[1.6] text-ink-2 md:text-[16px]">
          {project.description}
        </p>

        <span className="inline-flex items-center gap-1 text-[14px] font-medium text-accent md:justify-end">
          <span className="md:hidden">View repository</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 ease-fluid group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            strokeWidth={1.75}
          />
        </span>
      </a>
    </Reveal>
  );
}

const ProjectsGrid: React.FC = () => {
  return (
    <section id="projects" className="border-t border-line px-5 py-16 md:px-12 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-[56px] leading-[0.98] tracking-tight md:text-[96px]">Projects</h2>
        </Reveal>

        <div className="mt-10 border-t border-line md:mt-14">
          {homeProjects.map((project, index) => (
            <ProjectRow key={project.title} project={project} index={index} />
          ))}
        </div>

        <Reveal className="mt-12">
          <Pill onClick={goMore} variant="ghost">
            More work
          </Pill>
        </Reveal>
      </div>
    </section>
  );
};

export default ProjectsGrid;

export function EarlierWork() {
  const earlier = portfolioProjects.filter((p) => !homeProjects.includes(p));
  return (
    <section className="border-t border-line px-5 py-16 md:px-12 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h3 className="font-display text-[36px] leading-[1.05] tracking-tight md:text-[48px]">More projects</h3>
        </Reveal>

        <div className="mt-10 border-t border-line">
          {earlier.map((project) => (
            <Reveal key={project.title}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-2 border-b border-line py-6 transition-colors duration-500 ease-fluid hover:bg-ink/[0.03] md:grid-cols-[1fr_1.4fr_auto] md:items-baseline md:gap-10 md:px-3"
              >
                <div>
                  <h4 className="text-[18px] font-medium text-ink">{project.title}</h4>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">{project.category}</p>
                </div>
                <p className="text-[15px] leading-[1.6] text-ink-2">{project.description}</p>
                <ArrowUpRight
                  className="hidden h-4 w-4 text-mute transition-transform duration-500 ease-fluid group-hover:-translate-y-[1px] group-hover:translate-x-1 group-hover:text-accent md:block"
                  strokeWidth={1.5}
                />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
