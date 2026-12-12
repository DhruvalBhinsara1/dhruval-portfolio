import { ArrowLeft } from "lucide-react";
import { navigate } from "@/lib/router";
import { Reveal } from "./ui";
import ProjectsGrid, { EarlierWork } from "./ProjectsGrid";

export default function ProjectsPage() {
  return (
    <>
      <section className="px-5 pb-6 pt-28 md:px-12 md:pb-8 md:pt-36">
        <Reveal className="mx-auto max-w-6xl">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="mb-6 inline-flex cursor-pointer items-center gap-1.5 text-[14px] font-medium text-mute transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            Back to home
          </button>
          <h1 className="font-display text-[48px] leading-[0.98] tracking-tight md:text-[84px]">
            All work
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-[1.6] text-ink-2">
            Machine learning models, full-stack systems, mobile apps, and foundational data analytics projects.
          </p>
        </Reveal>
      </section>
      <ProjectsGrid showAllLink={false} hideHeading />
      <EarlierWork />
    </>
  );
}
