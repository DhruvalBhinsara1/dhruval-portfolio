import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { memojiImages, nextMemoji } from "../data/memoji";
import { goSection, navigate } from "@/lib/router";

const footerLinks = [
  { label: "About", target: "about" },
  { label: "Experience", target: "experience" },
  { label: "Projects", target: "projects" },
  { label: "Contact", target: "contact" },
];

const external = [
  { label: "GitHub", href: "https://github.com/DhruvalBhinsara1" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/dhruvalbhinsara" },
  { label: "Email", href: "mailto:dhruvalbhinsara460@gmail.com" },
];

const linkClass =
  "cursor-pointer text-[15px] text-ink-2 transition-colors duration-500 ease-fluid hover:text-accent";

const Footer: React.FC = () => {
  const [memojiIdx, setMemojiIdx] = useState(0);

  return (
    <footer className="overflow-hidden border-t border-line px-5 pb-10 pt-16 md:px-12 md:pt-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-display text-[clamp(3.5rem,13vw,11rem)] leading-[0.9] tracking-[-0.03em] text-ink">
          <span className="relative inline-block">
            Dhruva
            <span className="relative inline-block">
              <span className="relative z-10">l</span>
              {/* Memoji peeking out from behind the 'l' */}
              <motion.button
                type="button"
                onClick={() => setMemojiIdx((i) => nextMemoji(i))}
                aria-label="Shuffle memoji"
                initial={{ opacity: 0, x: -24, scale: 0.78, rotate: -10 }}
                whileInView={{ opacity: 1, x: 0, scale: 1, rotate: 4 }}
                whileHover={{ x: 6, y: -4, scale: 1.05, rotate: 8 }}
                whileTap={{ scale: 0.94 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="pointer-events-auto absolute left-[0.02em] top-[-0.08em] z-0 h-[1.05em] w-[1.05em] cursor-pointer select-none"
              >
                <img
                  src={memojiImages[memojiIdx]}
                  alt="Dhruval Bhinsara memoji"
                  className="h-full w-full object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.12)]"
                  loading="lazy"
                />
              </motion.button>
            </span>
          </span>
          <br />
          <span className="relative z-10 text-accent">Bhinsara</span>
        </p>

        <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <span />
          <ul className="space-y-3">
            {footerLinks.map((l) => (
              <li key={l.target}>
                <button type="button" onClick={() => goSection(l.target)} className={linkClass}>
                  {l.label}
                </button>
              </li>
            ))}
            <li>
              <button type="button" onClick={() => navigate("/projects")} className={linkClass}>
                All projects
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate("/resume")} className={linkClass}>
                Resume
              </button>
            </li>
          </ul>
          <ul className="space-y-3">
            {external.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`${linkClass} inline-flex items-center gap-1`}
                >
                  {l.label}
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-12 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
          &copy; {new Date().getFullYear()} Dhruval Bhinsara
        </p>
      </div>
    </footer>
  );
};

export default Footer;
