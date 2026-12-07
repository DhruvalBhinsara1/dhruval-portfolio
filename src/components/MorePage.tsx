import { Suspense, lazy } from "react";
import { Reveal } from "./ui";
import { EarlierWork } from "./ProjectsGrid";
import { Credentials } from "./ExperienceSection";
import { ResumeSkeleton } from "./Skeleton";

const ResumeSection = lazy(() => import("./ResumeSection"));

export default function MorePage() {
  return (
    <>
      <section className="px-5 pb-10 pt-28 md:px-12 md:pb-14 md:pt-36">
        <Reveal className="mx-auto max-w-6xl">
          <h1 className="font-display text-[56px] leading-[0.98] tracking-tight md:text-[96px]">More</h1>
        </Reveal>
      </section>
      <EarlierWork />
      <Credentials />
      <Suspense fallback={<ResumeSkeleton />}>
        <ResumeSection />
      </Suspense>
    </>
  );
}
