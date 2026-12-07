import React from "react";
import { ArrowUpRight } from "lucide-react";
import { goMore, goSection } from "./ui";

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

const Footer: React.FC = () => (
  <footer className="border-t border-line px-5 pb-10 pt-16 md:px-12 md:pt-20">
    <div className="mx-auto max-w-6xl">
      <p className="font-display text-[clamp(3.5rem,13vw,11rem)] leading-[0.9] tracking-[-0.03em] text-ink">
        Dhruval
        <br />
        <em className="text-accent">Bhinsara</em>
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
            <button type="button" onClick={goMore} className={linkClass}>
              More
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

export default Footer;
