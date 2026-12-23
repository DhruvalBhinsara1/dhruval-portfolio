import React from "react";
import { motion } from "framer-motion";
import { Pill, ease } from "./ui";
import { scrollToSection } from "@/lib/router";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

const HeroSection: React.FC = () => (
  <section id="home" className="relative px-5 pb-16 pt-28 md:px-12 md:pb-24 md:pt-32">
    <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.6fr_1fr] md:gap-16">
      <div>
        <motion.h1
          {...rise(0.1)}
          className="font-display text-[clamp(2.75rem,5.6vw,5.25rem)] font-semibold leading-[0.96] tracking-[-0.035em] text-ink"
        >
          I ship iOS apps, build <span className="text-accent">ML and LLM systems</span>, and write the backends they run on.
        </motion.h1>
        <motion.p {...rise(0.25)} className="mt-8 max-w-md text-[19px] leading-[1.55] text-ink-2 md:text-[21px]">
          I'm Dhruval Bhinsara, a CS student from Surat and iOS developer at Core Defenses.
        </motion.p>
        <motion.div {...rise(0.35)} className="mt-9">
          <Pill onClick={() => scrollToSection("projects")}>See my projects</Pill>
        </motion.div>
      </div>

      <motion.img
        {...rise(0.2)}
        src="/dhruval-hero.jpg"
        alt="Dhruval Bhinsara"
        className="aspect-[4/5] w-full rounded-[2rem] object-cover"
      />
    </div>
  </section>
);

export default HeroSection;
