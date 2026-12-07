import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

function scrollToSection(id: string) {
  let attempts = 0;
  const scroll = () => {
    const section = document.getElementById(id);
    if (section) {
      const top = Math.max(section.getBoundingClientRect().top + window.scrollY - 64, 0);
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

/* ── Custom macOS-style Squircle App Icons ── */

function HomeAppIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="dock-home-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5eb5ff" />
          <stop offset="100%" stopColor="#0066cc" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#dock-home-bg)" />
      <path
        d="M32 16L14 31h5v16a2 2 0 0 0 2 2h7V37h8v12h7a2 2 0 0 0 2-2V31h5L32 16z"
        fill="#ffffff"
      />
    </svg>
  );
}

function AboutAppIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="dock-about-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a4a4f" />
          <stop offset="100%" stopColor="#1d1d1f" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#dock-about-bg)" />
      <circle cx="32" cy="24" r="8.5" fill="#ffffff" />
      <path
        d="M17 48c0-7.5 6.7-13 15-13s15 5.5 15 13v2H17v-2z"
        fill="#ffffff"
        fillOpacity="0.92"
      />
      <circle cx="46" cy="18" r="4" fill="#2997ff" />
    </svg>
  );
}

function ExperienceAppIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="dock-exp-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#c2410c" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#dock-exp-bg)" />
      <path
        d="M25 20a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3h7a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V27a4 4 0 0 1 4-4h7v-3zm3 0v3h8v-3h-8z"
        fill="#ffffff"
      />
      <rect x="28" y="32" width="8" height="4" rx="1.5" fill="#c2410c" />
    </svg>
  );
}

function ProjectsAppIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="dock-proj-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c2c2e" />
          <stop offset="100%" stopColor="#141416" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#dock-proj-bg)" />
      <rect x="10" y="13" width="44" height="38" rx="7" fill="#1d1d1f" stroke="#3a3a3c" strokeWidth="1.5" />
      <circle cx="17" cy="20" r="2" fill="#ff5f56" />
      <circle cx="23" cy="20" r="2" fill="#ffbd2e" />
      <circle cx="29" cy="20" r="2" fill="#27c93f" />
      <path d="M18 30l6 5-6 5" stroke="#30d158" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <line x1="28" y1="40" x2="39" y2="40" stroke="#2997ff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function ResumeAppIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="dock-res-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5f5f7" />
          <stop offset="100%" stopColor="#e5e5ea" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#dock-res-bg)" />
      <path d="M19 14h18l9 9v27a2 2 0 0 1-2 2H19a2 2 0 0 1-2-2V16a2 2 0 0 1 2-2z" fill="#ffffff" />
      <path d="M37 14v7a2 2 0 0 0 2 2h7" fill="#d1d1d6" />
      <rect x="22" y="23" width="12" height="3.5" rx="1.75" fill="#0066cc" />
      <rect x="22" y="30" width="19" height="2.5" rx="1.25" fill="#8e8e93" />
      <rect x="22" y="36" width="19" height="2.5" rx="1.25" fill="#8e8e93" />
      <rect x="22" y="42" width="13" height="2.5" rx="1.25" fill="#aeaeb2" />
    </svg>
  );
}

function ContactAppIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="dock-mail-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0066cc" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#dock-mail-bg)" />
      <rect x="13" y="20" width="38" height="24" rx="4" fill="#ffffff" />
      <path
        d="M15 22l17 13 17-13"
        stroke="#0066cc"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

function AssistantAppIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="dock-ai-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0066cc" />
          <stop offset="100%" stopColor="#1d1d1f" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#dock-ai-bg)" />
      <path
        d="M32 15c1.5 9.5 7.5 15.5 17 17-9.5 1.5-15.5 7.5-17 17-1.5-9.5-7.5-15.5-17-17 9.5-1.5 15.5-7.5 17-17z"
        fill="#ffffff"
      />
      <circle cx="46" cy="18" r="2.5" fill="#2997ff" />
    </svg>
  );
}

function GitHubAppIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <rect width="64" height="64" rx="15" fill="#24292f" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M32 15c-9.4 0-17 7.6-17 17 0 7.5 4.9 13.9 11.6 16.1.9.2 1.2-.4 1.2-.8v-3c-4.7 1-5.7-2-5.7-2-.8-2-1.9-2.5-1.9-2.5-1.5-1 .1-1 .1-1 1.7.1 2.6 1.8 2.6 1.8 1.5 2.6 4 1.8 5 1.4.2-1.1.6-1.8 1.1-2.2-3.8-.4-7.7-1.9-7.7-8.4 0-1.9.7-3.4 1.8-4.6-.2-.4-.8-2.2.2-4.5 0 0 1.4-.5 4.7 1.7a16.4 16.4 0 0 1 8.5 0c3.3-2.2 4.7-1.7 4.7-1.7.9 2.3.3 4.1.2 4.5 1.1 1.2 1.8 2.7 1.8 4.6 0 6.5-4 8-7.8 8.4.6.5 1.2 1.6 1.2 3.2v4.7c0 .5.3 1 1.2.8A17 17 0 0 0 49 32c0-9.4-7.6-17-17-17z"
        fill="#ffffff"
      />
    </svg>
  );
}

function LinkedInAppIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="dock-li-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e88e5" />
          <stop offset="100%" stopColor="#0a66c2" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#dock-li-bg)" />
      <rect x="19" y="27" width="6" height="18" rx="1" fill="#ffffff" />
      <circle cx="22" cy="21" r="3.4" fill="#ffffff" />
      <path
        d="M29 27h5.7v2.5h.1c.8-1.5 2.7-3 5.6-3 6 0 7.1 3.9 7.1 9V45h-6v-8.4c0-2 0-4.6-2.8-4.6s-3.2 2.2-3.2 4.4V45h-6V27z"
        fill="#ffffff"
      />
    </svg>
  );
}

type DockEntry = {
  key: string;
  label: string;
  icon: ReactNode;
} & (
  | { kind: "section"; id: string }
  | { kind: "link"; href: string }
  | { kind: "action"; action: "open_chat" }
);

const sectionIds = ["home", "about", "experience", "projects", "resume", "contact"];

const navEntries: DockEntry[] = [
  { key: "home", kind: "section", id: "home", label: "Home", icon: <HomeAppIcon /> },
  { key: "about", kind: "section", id: "about", label: "About", icon: <AboutAppIcon /> },
  { key: "experience", kind: "section", id: "experience", label: "Experience", icon: <ExperienceAppIcon /> },
  { key: "projects", kind: "section", id: "projects", label: "Projects", icon: <ProjectsAppIcon /> },
  { key: "resume", kind: "section", id: "resume", label: "Resume", icon: <ResumeAppIcon /> },
  { key: "contact", kind: "section", id: "contact", label: "Contact", icon: <ContactAppIcon /> },
];

const utilityEntries: DockEntry[] = [
  { key: "ai_chat", kind: "action", action: "open_chat", label: "Ask AI", icon: <AssistantAppIcon /> },
  { key: "github", kind: "link", href: "https://github.com/DhruvalBhinsara1", label: "GitHub", icon: <GitHubAppIcon /> },
  { key: "linkedin", kind: "link", href: "https://www.linkedin.com/in/dhruvalbhinsara", label: "LinkedIn", icon: <LinkedInAppIcon /> },
];

function DockItem({
  entry,
  mouseX,
  active,
  onOpenChat,
}: {
  entry: DockEntry;
  mouseX: MotionValue<number>;
  active: boolean;
  onOpenChat: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);

  const distance = useTransform(mouseX, (x) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return x - bounds.x - bounds.width / 2;
  });

  const sizeTransform = useTransform(distance, [-110, 0, 110], [44, 64, 44]);
  const size = useSpring(sizeTransform, { mass: 0.12, stiffness: 220, damping: 18 });

  const handleActivate = () => {
    if (entry.kind === "section") {
      scrollToSection(entry.id);
    } else if (entry.kind === "action" && entry.action === "open_chat") {
      onOpenChat();
    } else if (entry.kind === "link") {
      window.open(entry.href, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="relative flex flex-col items-center">
      <motion.button
        ref={ref}
        type="button"
        style={{ width: size, height: size }}
        whileTap={{ scale: 0.88 }}
        onClick={handleActivate}
        aria-label={entry.label}
        className="group relative cursor-pointer rounded-[22%] shadow-[0_4px_12px_rgba(0,0,0,0.16)] ring-1 ring-black/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0066cc]"
      >
        {/* Tooltip */}
        <span className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full bg-[#1d1d1f] px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-sm transition-all duration-150 group-hover:translate-y-0 group-hover:opacity-100">
          {entry.label}
        </span>

        <span className="block h-full w-full overflow-hidden rounded-[inherit]">
          {entry.icon}
        </span>
      </motion.button>

      {active && (
        <span
          className="absolute -bottom-1.5 h-1 w-1 rounded-full bg-[#1d1d1f]/75"
          aria-hidden="true"
        />
      )}
    </div>
  );
}

export default function AppleDock() {
  const mouseX = useMotionValue(Infinity);
  const [active, setActive] = useState("home");

  const focusAssistant = () => {
    window.dispatchEvent(new Event("focus-portfolio-ai"));
  };

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const anchor = window.scrollY + window.innerHeight * 0.35;
      let current = sectionIds[0];
      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (!section) return;
        const top = section.offsetTop;
        if (anchor >= top && anchor < top + section.offsetHeight) current = id;
      });
      setActive(current);
    };
    const onScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3.5 z-40 hidden justify-center md:flex">
      <nav
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="pointer-events-auto flex h-[62px] items-end gap-2 rounded-[22px] border border-[#e0e0e0] bg-white/80 px-3 pb-2.5 shadow-[0_12px_36px_rgba(0,0,0,0.12)] backdrop-blur-2xl"
        aria-label="Dock navigation"
      >
        {navEntries.map((entry) => (
          <DockItem
            key={entry.key}
            entry={entry}
            mouseX={mouseX}
            active={entry.kind === "section" && entry.id === active}
            onOpenChat={focusAssistant}
          />
        ))}

        <div className="mx-1 mb-1.5 h-7 w-px bg-[#e0e0e0]" aria-hidden="true" />

        {utilityEntries.map((entry) => (
          <DockItem
            key={entry.key}
            entry={entry}
            mouseX={mouseX}
            active={false}
            onOpenChat={focusAssistant}
          />
        ))}
      </nav>
    </div>
  );
}
