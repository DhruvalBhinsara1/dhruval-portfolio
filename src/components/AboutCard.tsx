import React from "react";
import { Reveal } from "./ui";

const AboutCard: React.FC = () => {
  return (
    <section id="about" className="border-t border-line px-5 py-12 md:px-12 md:py-16">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <Reveal>
          <h2 className="font-display text-[56px] leading-[0.98] tracking-tight md:text-[96px]">About</h2>
        </Reveal>

        <div>

          <Reveal delay={0.1} className="max-w-xl space-y-5 text-[17px] leading-[1.65] text-ink-2 md:text-[18px]">
            <p>Computer science undergrad at Parul University, Vadodara, graduating in 2028. Home is Surat.</p>
            <p>
              I started in data analytics, moved to PyTorch and LLM work, and now build whole products: an AI/ML
              internship at ShivAIverse and SwiftUI work for Core Defenses.
            </p>
            <p className="text-mute">Off screen: Formula 1, filmmaking, reading, indie rock.</p>
          </Reveal>

        </div>
      </div>
    </section>
  );
};

export default AboutCard;
