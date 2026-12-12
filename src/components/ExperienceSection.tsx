import React from "react";
import { Bezel, Reveal } from "./ui";
import HorizontalDeck from "./HorizontalDeck";
import { certifications, educationItems, experienceItems } from "@/data/portfolio";

const ExperienceSection: React.FC = () => {
  return (
    <HorizontalDeck
      id="experience"
      title={
        <h2 className="font-display text-[48px] leading-[0.98] tracking-tight md:text-[72px]">
          Experience
        </h2>
      }
    >
      {experienceItems.map((item, idx) => (
        <article
          key={`${item.company}-${item.role}`}
          className={`flex w-[82vw] flex-none snap-start flex-col justify-between sm:w-[380px] md:w-[440px] ${
            idx < experienceItems.length - 1 ? "border-r border-line pr-8 md:pr-10" : "pr-4"
          }`}
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
              {item.period}
            </p>
            <h3 className="mt-3 font-display text-[30px] leading-[1.05] tracking-tight md:text-[38px]">
              {item.company}
            </h3>
            <p className="mt-2 text-[15px] font-medium text-ink">{item.role}</p>
            <p className="mt-0.5 text-[13px] text-mute">
              {item.location} · {item.employment}
            </p>
          </div>

          <ul className="mt-6 space-y-2.5 text-[14px] leading-[1.6] text-ink-2">
            {item.points.map((point) => (
              <li key={point} className="flex gap-2.5">
                <span className="mt-[0.68em] h-px w-3.5 flex-none bg-accent" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </HorizontalDeck>
  );
};

export default ExperienceSection;

export function Credentials() {
  return (
    <section className="border-t border-line px-5 py-16 md:px-12 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 md:grid-cols-12">
          {educationItems.map((item) => (
            <Reveal key={item.school} className="md:col-span-5">
              <Bezel className="h-full" innerClassName="p-8 md:p-10">
                <h3 className="font-display text-[32px] leading-[1.05] tracking-tight md:text-[38px]">
                  {item.school}
                </h3>
                <p className="mt-3 text-[16px] font-medium">{item.degree}</p>
                <p className="mt-1 text-[14px] text-mute">
                  {item.location} · {item.period}
                </p>
                <p className="mt-6 text-[15px] leading-[1.6] text-ink-2">{item.detail}</p>
              </Bezel>
            </Reveal>
          ))}

          <Reveal delay={0.1} className="md:col-span-7">
            <Bezel className="h-full" innerClassName="p-8 md:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Certifications</p>
              <ul className="mt-6 divide-y divide-line">
                {certifications.map((cert) => (
                  <li key={cert.title} className="flex items-baseline justify-between gap-6 py-3.5">
                    <p className="text-[15px] text-ink">
                      {cert.title} <span className="text-mute">· {cert.issuer}</span>
                    </p>
                    <span className="flex-none font-mono text-[12px] text-mute">{cert.date}</span>
                  </li>
                ))}
              </ul>
            </Bezel>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
