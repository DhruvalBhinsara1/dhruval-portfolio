import { useEffect, useState } from "react";
import { Github, Linkedin } from "lucide-react";
import MemojiScreen from "./MemojiScreen";
import { goMore, goSection, useIsMore } from "./ui";

const resumeHref = "/assets/Dhruval_Bhinsara_Resume.pdf";

const navLinks: { name: string; id: string; href?: string }[] = [
  { name: "About", id: "about" },
  { name: "Experience", id: "experience" },
  { name: "Projects", id: "projects" },
  { name: "Resume", id: "resume", href: resumeHref },
  { name: "More", id: "more" },
  { name: "Contact", id: "contact" },
];

const ids = ["home", "about", "experience", "projects", "contact"];

export default function Navbar() {
  const [scrolled, setActive] = useState("home");
  const isMore = useIsMore();
  const active = isMore ? "more" : scrolled;
  const [open, setOpen] = useState(false);
  const [memojiOpen, setMemojiOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      const anchor = window.scrollY + window.innerHeight * 0.35;
      let current = "home";
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && anchor >= el.offsetTop && anchor < el.offsetTop + el.offsetHeight) current = id;
      });
      setActive(current);
    };
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    // Wait for the overlay to release the scroll lock before scrolling.
    window.setTimeout(() => (id === "more" ? goMore() : goSection(id)), open ? 50 : 0);
  };

  const iconBtn =
    "grid h-9 w-9 place-items-center rounded-full text-ink-2 transition-colors duration-500 ease-fluid hover:bg-ink/[0.07] hover:text-ink";

  return (
    <>
      <MemojiScreen open={memojiOpen} onClose={() => setMemojiOpen(false)} />

      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-5">
        <nav
          aria-label="Primary"
          className="pointer-events-auto flex w-max max-w-full items-center gap-1 rounded-full bg-card/75 p-1.5 ring-1 ring-line backdrop-blur-2xl"
        >
          <button
            type="button"
            onClick={() => setMemojiOpen(true)}
            aria-label="Open memoji"
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-ink font-mono text-[11px] font-medium text-card transition-transform duration-500 ease-fluid hover:scale-105 active:scale-95"
          >
            DB
          </button>
          <button
            type="button"
            onClick={() => go("home")}
            className="cursor-pointer px-3 text-[15px] font-medium text-ink"
          >
            Dhruval
          </button>

          <ul className="hidden items-center md:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                {(() => {
                  const cls = `block cursor-pointer rounded-full px-3.5 py-1.5 text-[14px] transition-[background-color,color] duration-500 ease-fluid ${
                    active === link.id ? "bg-ink text-card" : "text-ink-2 hover:bg-ink/[0.07] hover:text-ink"
                  }`;
                  return link.href ? (
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls}>
                      {link.name}
                    </a>
                  ) : (
                    <button type="button" onClick={() => go(link.id)} className={cls}>
                      {link.name}
                    </button>
                  );
                })()}
              </li>
            ))}
          </ul>

          <span className="mx-1 hidden h-4 w-px bg-line md:block" />

          <a
            href="https://github.com/DhruvalBhinsara1"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className={`${iconBtn} hidden md:grid`}
          >
            <Github className="h-4 w-4" strokeWidth={1.25} />
          </a>
          <a
            href="https://www.linkedin.com/in/dhruvalbhinsara"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={`${iconBtn} hidden md:grid`}
          >
            <Linkedin className="h-4 w-4" strokeWidth={1.25} />
          </a>

          {/* Hamburger morphs into an X */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="relative ml-1 h-9 w-9 cursor-pointer rounded-full bg-ink/[0.07] md:hidden"
          >
            <span
              className={`absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 bg-ink transition-transform duration-700 ease-fluid ${
                open ? "translate-y-0 rotate-45" : "-translate-y-[3px]"
              }`}
            />
            <span
              className={`absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 bg-ink transition-transform duration-700 ease-fluid ${
                open ? "translate-y-0 -rotate-45" : "translate-y-[3px]"
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Full-screen menu */}
      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-30 flex flex-col justify-center bg-paper/85 px-8 backdrop-blur-3xl transition-opacity duration-700 ease-fluid md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1">
          {[{ name: "Home", id: "home", href: undefined as string | undefined }, ...navLinks].map((link, i) => {
            const cls = `block cursor-pointer font-display text-[56px] leading-[1.05] tracking-tight transition-[transform,opacity] duration-700 ease-fluid ${
              open ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
            } ${active === link.id ? "text-accent" : "text-ink"}`;
            const style = { transitionDelay: open ? `${100 + i * 50}ms` : "0ms" };
            return (
              <li key={link.id} className="overflow-hidden">
                {link.href ? (
                  <a href={link.href} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} style={style} className={cls}>
                    {link.name}
                  </a>
                ) : (
                  <button type="button" tabIndex={open ? 0 : -1} onClick={() => go(link.id)} style={style} className={cls}>
                    {link.name}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
        <div
          style={{ transitionDelay: open ? "450ms" : "0ms" }}
          className={`mt-10 flex items-center gap-2 transition-[transform,opacity] duration-700 ease-fluid ${
            open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <a href="https://github.com/DhruvalBhinsara1" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconBtn}>
            <Github className="h-5 w-5" strokeWidth={1.25} />
          </a>
          <a href="https://www.linkedin.com/in/dhruvalbhinsara" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconBtn}>
            <Linkedin className="h-5 w-5" strokeWidth={1.25} />
          </a>
        </div>
      </div>
    </>
  );
}
