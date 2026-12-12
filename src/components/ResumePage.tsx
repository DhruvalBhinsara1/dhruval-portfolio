import { Suspense, lazy } from "react";
import { ArrowLeft } from "lucide-react";
import { navigate } from "@/lib/router";
import { Reveal } from "./ui";
import { Credentials } from "./ExperienceSection";
import { ResumeSkeleton } from "./Skeleton";

const ResumeSection = lazy(() => import("./ResumeSection"));

export default function ResumePage() {
  return (
    <>
      <section className="px-5 pb-4 pt-28 md:px-12 md:pt-36">
        <Reveal className="mx-auto max-w-6xl">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="mb-4 inline-flex cursor-pointer items-center gap-1.5 text-[14px] font-medium text-mute transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            Back to home
          </button>
        </Reveal>
      </section>
      <Suspense fallback={<ResumeSkeleton />}>
        <ResumeSection />
      </Suspense>
      <Credentials />
    </>
  );
}
