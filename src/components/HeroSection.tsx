import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pill, ease, scrollToSection } from "./ui";
import { memojiImages, nextMemoji } from "../data/memoji";

function MemojiAvatar() {
  const [index, setIndex] = React.useState(0);
  const shuffle = React.useCallback(() => setIndex((i) => nextMemoji(i)), []);

  return (
    <motion.button
      type="button"
      onClick={shuffle}
      aria-label="Shuffle memoji"
      className="group relative aspect-square w-full cursor-pointer"
      whileTap={{ scale: 0.97 }}
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={index}
          src={memojiImages[index]}
          alt="Dhruval Bhinsara"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{ type: "spring", stiffness: 380, damping: 26 }}
          className="absolute inset-0 h-full w-full object-contain transition-transform duration-700 ease-fluid group-hover:scale-105"
        />
      </AnimatePresence>
    </motion.button>
  );
}

const HeroSection: React.FC = () => {
  return (
    <section id="home" className="relative px-5 pb-16 pt-28 md:px-12 md:pb-24 md:pt-36">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-end gap-12 md:grid-cols-[1.5fr_0.7fr] md:gap-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease }}
            >
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.1, delay: 0.1, ease }}
              className="font-display text-[clamp(2.75rem,6.4vw,5.75rem)] leading-[0.95] tracking-[-0.025em] text-ink"
            >
              I ship iOS apps, build <em className="text-accent">ML and LLM systems</em>, and write the backends they run on.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease }}
              className="mt-10 max-w-xl text-[17px] leading-[1.6] text-ink-2 md:text-[19px]"
            >
              I'm Dhruval Bhinsara, a CS undergrad. I write SwiftUI for a production app at Core Defenses, and I built
              CivicOS, a complaint system for city governments.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4, ease }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <Pill onClick={() => scrollToSection("projects")}>See the projects</Pill>
              <Pill variant="ghost" href="/assets/Dhruval_Bhinsara_Resume.pdf" external>
                Resume PDF
              </Pill>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.25, ease }}
            className="mx-auto w-full max-w-[17rem] md:mx-0 md:max-w-none"
          >
            <MemojiAvatar />
            <p className="mt-2 text-center text-[13px] text-mute">Tap to shuffle</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
