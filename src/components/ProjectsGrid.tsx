import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Bezel, Pill, Reveal, goMore } from "./ui";
import { portfolioProjects } from "@/data/portfolio";
import type { PortfolioProject } from "@/data/portfolio";

// Home shows four equal cards. CivicOS and the rest live on the More page.
const homeProjects = portfolioProjects
  .filter((p) => p.priority === "featured" && p.title !== "CivicOS")
  .slice(0, 4);

function FeaturedCard({ project }: { project: PortfolioProject }) {
  return (
    <Reveal className="md:col-span-6">
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} on GitHub`}
        className="group block h-full rounded-[2rem] transition-transform duration-500 ease-fluid active:scale-[0.99]"
      >
        <Bezel className="h-full transition-colors duration-500 ease-fluid group-hover:bg-ink/[0.07]">
          <div className="flex h-full flex-col justify-between gap-8 p-7 md:p-9">
            <div>
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">{project.category}</p>
                <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-ink/[0.07] transition-transform duration-500 ease-fluid group-hover:-translate-y-[1px] group-hover:translate-x-1 group-hover:scale-105">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </span>
              </div>
              <h3 className="mt-6 font-display text-[34px] leading-[1.02] tracking-tight md:text-[40px]">
                {project.title}
              </h3>
              <p className="mt-5 max-w-xl text-[15px] leading-[1.65] text-ink-2">{project.description}</p>
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-mute">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </Bezel>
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

        <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-12">
          {homeProjects.map((project) => (
            <FeaturedCard key={project.title} project={project} />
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
