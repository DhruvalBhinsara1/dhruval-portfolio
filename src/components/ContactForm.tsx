import React, { useState } from "react";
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

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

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
      const apiUrl =
        import.meta.env.MODE === "production"
          ? "/api/send-email"
          : "http://localhost:3001/api/send-email";

      const response = await fetch(apiUrl, {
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
    "w-full rounded-[1.1rem] border border-night-line bg-night px-4 text-[15px] text-card outline-none transition-[border-color,background-color] duration-500 ease-fluid placeholder:text-night-mute/70 focus:border-card/40 focus:bg-night";

  return (
    <section id="contact" className="border-t border-line px-5 py-16 md:px-12 md:py-24">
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
                    className="group flex items-center justify-between gap-4 border-b border-night-line py-4 text-[15px] text-card transition-colors duration-500 ease-fluid hover:text-[#e08a62]"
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
                    className="group flex items-center justify-between gap-4 border-b border-night-line py-4 text-[15px] text-card transition-colors duration-500 ease-fluid hover:text-[#e08a62]"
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
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`${field} h-12`}
                      placeholder="Your name"
                      autoComplete="name"
                      required
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-night-mute">
                      Email
                    </span>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`${field} h-12`}
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                    />
                  </label>
                </div>

                <label className="block flex-1">
                  <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-night-mute">
                    Message
                  </span>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className={`${field} min-h-[10rem] resize-none py-3 leading-[1.6]`}
                    placeholder="What are you working on?"
                    required
                  />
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
