import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, ArrowUpRight, CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { Bezel, Pill, Reveal } from "./ui";

type ContactFormData = {
  name: string;
  email: string;
  message: string;
};

type SubmitStatus = "idle" | "sending" | "success" | "error";

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  message: "",
};

async function readErrorMessage(response: Response) {
  try {
    const data = (await response.json()) as { error?: string };
    return data.error || "The message could not be sent.";
  } catch {
    return "The message could not be sent.";
  }
}

function useSmoothCaret(
  elRef: React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>,
  value: string,
  multiline: boolean
) {
  const [focused, setFocused] = useState(false);
  const [coords, setCoords] = useState<{ x: number; y: number; visible: boolean }>({
    x: 16,
    y: 12,
    visible: false,
  });

  const measure = useCallback(() => {
    const el = elRef.current;
    if (!el || !focused) {
      setCoords((c) => (c.visible ? { ...c, visible: false } : c));
      return;
    }

    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    if (start !== end) {
      setCoords((c) => (c.visible ? { ...c, visible: false } : c));
      return;
    }

    const style = window.getComputedStyle(el);
    const mirror = document.createElement("div");
    mirror.style.position = "absolute";
    mirror.style.visibility = "hidden";
    mirror.style.pointerEvents = "none";
    mirror.style.top = "0";
    mirror.style.left = "-9999px";
    mirror.style.fontFamily = style.fontFamily;
    mirror.style.fontSize = style.fontSize;
    mirror.style.fontWeight = style.fontWeight;
    mirror.style.letterSpacing = style.letterSpacing;
    mirror.style.lineHeight = style.lineHeight;
    mirror.style.paddingTop = style.paddingTop;
    mirror.style.paddingRight = style.paddingRight;
    mirror.style.paddingBottom = style.paddingBottom;
    mirror.style.paddingLeft = style.paddingLeft;
    mirror.style.border = style.border;
    mirror.style.boxSizing = style.boxSizing;

    if (multiline) {
      mirror.style.width = `${el.clientWidth}px`;
      mirror.style.whiteSpace = "pre-wrap";
      mirror.style.wordWrap = "break-word";
    } else {
      mirror.style.whiteSpace = "pre";
    }

    mirror.textContent = value.slice(0, start);
    const marker = document.createElement("span");
    marker.textContent = "\u200b";
    mirror.appendChild(marker);
    document.body.appendChild(mirror);

    const rawX = marker.offsetLeft - el.scrollLeft;
    const rawY = marker.offsetTop - el.scrollTop;
    document.body.removeChild(mirror);

    const x = Math.max(12, Math.min(rawX, el.clientWidth - 14));
    const y = Math.max(8, Math.min(rawY, el.clientHeight - 24));
    setCoords({ x, y, visible: true });
  }, [elRef, focused, multiline, value]);

  useEffect(() => {
    measure();
  }, [measure, value]);

  return {
    focused,
    coords,
    handlers: {
      onFocus: () => {
        setFocused(true);
        requestAnimationFrame(measure);
      },
      onBlur: () => setFocused(false),
      onKeyUp: measure,
      onClick: measure,
      onScroll: measure,
      onSelect: measure,
    },
  };
}

function SmoothCaret({ x, y, visible, height }: { x: number; y: number; visible: boolean; height: number }) {
  if (!visible) return null;
  return (
    <motion.span
      aria-hidden="true"
      initial={false}
      animate={{ x, y, opacity: [1, 1, 0.25, 1] }}
      transition={{
        x: { type: "spring", stiffness: 620, damping: 38, mass: 0.35 },
        y: { type: "spring", stiffness: 620, damping: 38, mass: 0.35 },
        opacity: { duration: 1.05, repeat: Infinity, ease: "easeInOut" },
      }}
      style={{ height }}
      className="pointer-events-none absolute left-0 top-0 z-10 w-[2px] rounded-full bg-[#2997ff] shadow-[0_0_8px_rgba(41,151,255,0.55)]"
    />
  );
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const nameCaret = useSmoothCaret(nameRef, formData.name, false);
  const emailCaret = useSmoothCaret(emailRef, formData.email, false);
  const messageCaret = useSmoothCaret(messageRef, formData.message, true);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
    if (status !== "idle") {
      setStatus("idle");
      setErrorMsg("");
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(await readErrorMessage(response));
      }

      setStatus("success");
      setFormData(initialFormData);
    } catch (error: unknown) {
      setStatus("error");
      setErrorMsg(error instanceof Error ? error.message : "Something went wrong.");
    }
  };

  const field =
    "w-full rounded-[1.1rem] border border-night-line bg-night px-4 text-[15px] text-card outline-none transition-[border-color,box-shadow,background-color] duration-300 ease-fluid placeholder:text-night-mute/70 focus:border-[#2997ff]/60 focus:ring-2 focus:ring-[#2997ff]/20 focus:bg-night";

  return (
    <section id="contact" className="border-t border-line px-5 py-12 md:px-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Bezel dark innerClassName="p-8 md:p-14">
            <div className="grid gap-14 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
              <div className="flex flex-col justify-between gap-12">
                <div>
                  <h2 className="font-display text-[56px] leading-[0.98] tracking-tight text-card md:text-[96px]">Contact</h2>
                </div>

                <div className="space-y-2">
                  <a
                    href="mailto:dhruvalbhinsara460@gmail.com"
                    className="group flex items-center justify-between gap-4 border-b border-night-line py-4 text-[15px] text-card transition-colors duration-500 ease-fluid hover:text-[#2997ff]"
                  >
                    <span className="truncate">dhruvalbhinsara460@gmail.com</span>
                    <ArrowUpRight
                      className="h-4 w-4 flex-none transition-transform duration-500 ease-fluid group-hover:-translate-y-[1px] group-hover:translate-x-1"
                      strokeWidth={1.5}
                    />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/dhruvalbhinsara"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 border-b border-night-line py-4 text-[15px] text-card transition-colors duration-500 ease-fluid hover:text-[#2997ff]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight
                      className="h-4 w-4 flex-none transition-transform duration-500 ease-fluid group-hover:-translate-y-[1px] group-hover:translate-x-1"
                      strokeWidth={1.5}
                    />
                  </a>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-night-mute">
                      Name
                    </span>
                    <div className="relative">
                      <SmoothCaret x={nameCaret.coords.x} y={14} visible={nameCaret.coords.visible} height={20} />
                      <input
                        ref={nameRef}
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        {...nameCaret.handlers}
                        className={`${field} h-12 ${nameCaret.coords.visible ? "caret-transparent" : ""}`}
                        placeholder="Your name"
                        autoComplete="name"
                        required
                      />
                    </div>
                  </label>
                  <label className="block">
                    <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-night-mute">
                      Email
                    </span>
                    <div className="relative">
                      <SmoothCaret x={emailCaret.coords.x} y={14} visible={emailCaret.coords.visible} height={20} />
                      <input
                        ref={emailRef}
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        {...emailCaret.handlers}
                        className={`${field} h-12 ${emailCaret.coords.visible ? "caret-transparent" : ""}`}
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                      />
                    </div>
                  </label>
                </div>

                <label className="block flex-1">
                  <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-night-mute">
                    Message
                  </span>
                  <div className="relative">
                    <SmoothCaret x={messageCaret.coords.x} y={messageCaret.coords.y + 2} visible={messageCaret.coords.visible} height={20} />
                    <textarea
                      ref={messageRef}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      {...messageCaret.handlers}
                      rows={6}
                      className={`${field} min-h-[10rem] resize-none py-3 leading-[1.6] ${messageCaret.coords.visible ? "caret-transparent" : ""}`}
                      placeholder="What are you working on?"
                      required
                    />
                  </div>
                </label>

                <div className="mt-2 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <Pill
                    type="submit"
                    dark
                    disabled={status === "sending"}
                    icon={
                      status === "sending" ? (
                        <LoaderCircle className="h-4 w-4 animate-spin" strokeWidth={1.5} />
                      ) : (
                        <Send className="h-4 w-4" strokeWidth={1.5} />
                      )
                    }
                  >
                    {status === "sending" ? "Sending" : "Send message"}
                  </Pill>

                  <div aria-live="polite" className="min-h-6 text-[14px]">
                    {status === "success" && (
                      <p className="inline-flex items-center gap-2 text-[#9bd3a8]">
                        <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />
                        Message sent. Thank you.
                      </p>
                    )}
                    {status === "error" && (
                      <p className="inline-flex items-center gap-2 text-[#f09a8a]">
                        <AlertCircle className="h-4 w-4" strokeWidth={1.5} />
                        {errorMsg}
                      </p>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </Bezel>
        </Reveal>
      </div>
    </section>
  );
};

export default ContactForm;
