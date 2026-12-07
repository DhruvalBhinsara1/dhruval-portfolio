import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export const ease = [0.32, 0.72, 0, 1] as const;

/** Heavy fade-up on scroll entry. Transform, opacity and a short blur only. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.9, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] ${
        dark ? "border-night-line text-night-mute" : "border-line text-mute"
      }`}
    >
      {children}
    </span>
  );
}

/** Single flat surface with a hairline ring. No nested cards. */
export function Bezel({
  children,
  className = "",
  innerClassName = "",
  dark = false,
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`rounded-[2rem] ring-1 ${
        dark ? "bg-night-2 ring-night-line" : "bg-card ring-line"
      } ${className} ${innerClassName}`}
    >
      {children}
    </div>
  );
}

type PillProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  download?: boolean;
  variant?: "solid" | "ghost";
  dark?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  icon?: ReactNode;
};

/** Pill button with the trailing arrow nested in its own circle. */
export function Pill({
  children,
  href,
  onClick,
  external,
  download,
  variant = "solid",
  dark = false,
  type = "button",
  disabled,
  icon,
}: PillProps) {
  const base =
    "group inline-flex cursor-pointer items-center gap-3 rounded-full py-2 pl-6 pr-2 text-[15px] font-medium transition-[transform,background-color,border-color] duration-500 ease-fluid active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";
  const look =
    variant === "solid"
      ? dark
        ? "bg-card text-ink hover:bg-white"
        : "bg-ink text-card hover:bg-ink-2"
      : dark
        ? "border border-night-line text-card hover:border-card/40"
        : "border border-ink/20 text-ink hover:border-ink/50";
  const bubble =
    variant === "solid"
      ? dark
        ? "bg-ink/10"
        : "bg-card/15"
      : dark
        ? "bg-card/10"
        : "bg-ink/[0.07]";

  const inner = (
    <>
      <span>{children}</span>
      <span
        className={`grid h-9 w-9 place-items-center rounded-full transition-transform duration-500 ease-fluid group-hover:-translate-y-[1px] group-hover:translate-x-1 group-hover:scale-105 ${bubble}`}
      >
        {icon ?? <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={`${base} ${look}`}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download: true } : {})}
      >
        {inner}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${base} ${look}`}>
      {inner}
    </button>
  );
}

export function scrollToSection(id: string) {
  let attempts = 0;
  const scroll = () => {
    const el = document.getElementById(id);
    if (el) {
      const top = Math.max(el.getBoundingClientRect().top + window.scrollY - 24, 0);
      window.scrollTo({ top, behavior: "smooth" });
      return;
    }
    if (attempts < 20) {
      attempts += 1;
      window.setTimeout(scroll, 50);
    }
  };
  scroll();
}

// ponytail: hash route (#/more) instead of a router dependency; needs no server rewrites.
const isMoreRoute = () => window.location.hash === "#/more";

export function useIsMore() {
  const [more, setMore] = useState(isMoreRoute);
  useEffect(() => {
    const sync = () => setMore(isMoreRoute());
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return more;
}

export function goMore() {
  window.location.hash = "#/more";
}

/** Scroll to a home section, leaving the More page first if needed. */
export function goSection(id: string) {
  if (isMoreRoute()) {
    window.location.hash = "";
    window.setTimeout(() => scrollToSection(id), 150);
  } else {
    scrollToSection(id);
  }
}
