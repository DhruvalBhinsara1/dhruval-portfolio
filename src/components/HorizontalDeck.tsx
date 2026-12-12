import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface HorizontalDeckProps {
  id?: string;
  title: ReactNode;
  children: ReactNode;
  footerAction?: ReactNode;
}

export default function HorizontalDeck({ id, title, children, footerAction }: HorizontalDeckProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [maxShift, setMaxShift] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  const measure = useCallback(() => {
    const desktop = window.innerWidth >= 768;
    setIsDesktop(desktop);
    if (!desktop || !viewportRef.current || !trackRef.current) {
      setMaxShift(0);
      return;
    }
    const overflow = Math.max(0, trackRef.current.scrollWidth - viewportRef.current.clientWidth);
    setMaxShift(overflow);
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxShift]);

  const jumpDesktop = (direction: -1 | 1) => {
    const el = containerRef.current;
    if (!el) return;
    const step = Math.max(window.innerHeight * 0.45, 320);
    window.scrollBy({ top: direction * step, behavior: "smooth" });
  };

  const navBtn =
    "hidden md:grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-line text-ink-2 transition-colors duration-200 hover:border-accent hover:text-accent";

  return (
    <section
      id={id}
      ref={containerRef}
      style={isDesktop && maxShift > 0 ? { height: `calc(100vh + ${maxShift}px)` } : undefined}
      className="relative border-t border-line"
    >
      <div className="md:sticky md:top-0 md:flex md:min-h-screen md:flex-col md:justify-center md:overflow-hidden px-5 py-12 md:px-12 md:py-16">
        <div className="mx-auto w-full max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>{title}</div>

            {isDesktop && maxShift > 0 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => jumpDesktop(-1)}
                  aria-label="Scroll left"
                  className={navBtn}
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={() => jumpDesktop(1)}
                  aria-label="Scroll right"
                  className={navBtn}
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            )}
          </div>

          {/* Subtle scroll progress hairline */}
          {isDesktop && maxShift > 0 && (
            <div className="mt-6 h-px w-full bg-line overflow-hidden">
              <motion.div
                style={{ scaleX: scrollYProgress, transformOrigin: "0% 50%" }}
                className="h-full w-full bg-accent"
              />
            </div>
          )}

          {/* Desktop: scroll-linked horizontal track | Mobile: touch swipe */}
          <div
            ref={viewportRef}
            className="mt-8 overflow-x-auto md:mt-10 md:overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <motion.div
              ref={trackRef}
              style={isDesktop ? { x } : undefined}
              className="flex snap-x snap-mandatory gap-8 md:w-max md:gap-10 md:will-change-transform"
            >
              {children}
            </motion.div>
          </div>

          {footerAction && <div className="mt-8">{footerAction}</div>}
        </div>
      </div>
    </section>
  );
}
