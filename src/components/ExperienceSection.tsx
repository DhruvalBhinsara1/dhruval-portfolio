import React from "react";
import { Bezel, Reveal } from "./ui";
import { certifications, educationItems, experienceItems } from "@/data/portfolio";

const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="border-t border-line px-5 py-16 md:px-12 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-[56px] leading-[0.98] tracking-tight md:text-[96px]">Experience</h2>
        </Reveal>

        <div className="mt-10 border-t border-line md:mt-14">
          {experienceItems.map((item) => (
            <Reveal key={`${item.company}-${item.role}`}>
              <article className="grid gap-6 border-b border-line py-8 md:grid-cols-[11rem_1fr_1.1fr] md:gap-10 md:py-10">
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-mute">{item.period}</p>
                <div>
                  <h3 className="font-display text-[34px] leading-[1.05] tracking-tight md:text-[44px]">
                    {item.company}
                  </h3>
                  <p className="mt-3 text-[16px] font-medium text-ink">{item.role}</p>
                  <p className="mt-1 text-[14px] text-mute">
                    {item.location} · {item.employment}
                  </p>
                </div>
                <ul className="space-y-3 text-[15px] leading-[1.6] text-ink-2">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-[0.7em] h-px w-4 flex-none bg-accent" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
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
