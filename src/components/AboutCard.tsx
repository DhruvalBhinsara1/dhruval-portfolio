import React from "react";
import { Reveal } from "./ui";

const AboutCard: React.FC = () => {
  return (
    <section id="about" className="border-t border-line px-5 py-16 md:px-12 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <Reveal className="md:sticky md:top-32 md:self-start">
          <div className="mx-auto max-w-sm md:mx-0 md:-rotate-2">
            <div className="aspect-[4/5] overflow-hidden rounded-[2rem]">
              <img src="/dhruval-profile.jpg" alt="Dhruval Bhinsara" className="h-full w-full object-cover" loading="lazy" />
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <h2 className="font-display text-[56px] leading-[0.98] tracking-tight md:text-[96px]">About</h2>
          </Reveal>

          <Reveal delay={0.1} className="mt-10 max-w-xl space-y-5 text-[17px] leading-[1.65] text-ink-2 md:text-[18px]">
            <p>
              I'm a computer science undergrad in Surat, at Parul University, graduating in 2028. I started in data analytics,
              working in SQL, Python, Excel, Power BI and Tableau.
            </p>
            <p>
              Machine learning came next: PyTorch networks on real tabular data, compared against plain baselines. Then
              LLM work with the OpenAI API, embeddings and retrieval (RAG). From there I moved to whole products: an AI/ML internship at ShivAIverse, SwiftUI work for Core
              Defenses, and CivicOS, which I built on my own.
            </p>
            <p className="text-mute">Away from the keyboard: Formula 1, filmmaking, reading, indie rock.</p>
          </Reveal>

        </div>
      </div>
    </section>
  );
};

export default AboutCard;
