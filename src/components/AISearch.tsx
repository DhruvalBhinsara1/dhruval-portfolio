import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowRight,
  Bot,
  ExternalLink,
  LoaderCircle,
  RotateCcw,
  X,
} from "lucide-react";
import { guidePrompts } from "@/data/portfolio";
import { askPortfolioAI } from "@/lib/aiClient";
import type { ConversationTurn } from "@/lib/aiClient";
import { ragEngine } from "@/lib/ragEngine";
import type { RAGAction } from "@/lib/ragEngine";
import { renderSimpleMarkdown } from "@/lib/simpleMarkdown";
import { Bezel } from "./ui";

interface EmbeddedMessage {
  id: string;
  role: "user" | "assistant";
  title?: string;
  content: string;
  actions?: RAGAction[];
  suggestedQuestions?: string[];
  poweredBy?: "ai" | "local";
}

export default function AISearch() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<EmbeddedMessage[]>(() => {
    const initial = ragEngine.answer("");
    return [
      {
        id: "initial",
        role: "assistant",
        title: initial.title,
        content: initial.response,
        actions: initial.actions,
        suggestedQuestions: initial.suggestedQuestions,
        poweredBy: "local",
      },
    ];
  });
  const [isLoading, setIsLoading] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const requestIdRef = useRef(0);

  useEffect(() => {
    const handleFocusAI = () => {
      const homeEl = document.getElementById("home");
      if (homeEl) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      window.setTimeout(() => {
        inputRef.current?.focus();
      }, 250);
    };

    window.addEventListener("focus-portfolio-ai", handleFocusAI);
    return () => window.removeEventListener("focus-portfolio-ai", handleFocusAI);
  }, []);

  useEffect(() => {
    const el = threadRef.current;
    if (el && messages.length > 1) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages.length, isLoading]);

  const sendQuery = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const reqId = ++requestIdRef.current;
    const history: ConversationTurn[] = messages
      .filter((m) => m.id !== "initial")
      .slice(-6)
      .map((m) => ({ role: m.role, content: m.content }));

    const userMsg: EmbeddedMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    setMessages((prev) =>
      prev.length === 1 && prev[0].id === "initial" ? [userMsg] : [...prev, userMsg]
    );
    setQuery("");
    setIsLoading(true);

    const result = await askPortfolioAI(trimmed, history);
    if (reqId !== requestIdRef.current) return;

    const assistantMsg: EmbeddedMessage = {
      id: `assistant-${Date.now()}`,
      role: "assistant",
      title: result.title,
      content: result.response,
      actions: result.actions,
      suggestedQuestions: result.suggestedQuestions,
      poweredBy: result.poweredBy,
    };

    setMessages((prev) => [...prev, assistantMsg]);
    setIsLoading(false);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void sendQuery(query);
  };

  const resetThread = () => {
    requestIdRef.current += 1;
    const initial = ragEngine.answer("");
    setMessages([
      {
        id: "initial",
        role: "assistant",
        title: initial.title,
        content: initial.response,
        actions: initial.actions,
        suggestedQuestions: initial.suggestedQuestions,
        poweredBy: "local",
      },
    ]);
    setQuery("");
    setIsLoading(false);
  };

  const runAction = (action: RAGAction) => {
    if (action.external || action.url.startsWith("http") || action.url.startsWith("mailto:")) {
      window.open(action.url, "_blank", "noopener,noreferrer");
      return;
    }

    if (action.url.startsWith("#")) {
      const sectionId = action.url.replace("#", "");
      const el = document.getElementById(sectionId);
      if (el) {
        const top = Math.max(el.getBoundingClientRect().top + window.scrollY - 64, 0);
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  const hasConversation = messages.some((m) => m.id !== "initial");

  return (
    <section className="w-full" aria-label="Portfolio AI Assistant">
      <Bezel innerClassName="overflow-hidden">
        {/* Input Bar */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 border-b border-line px-5 py-3"
        >
          <Bot className="h-5 w-5 flex-none text-accent" strokeWidth={1.5} />
          <input
            id="portfolio-ai-input"
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-w-0 flex-1 bg-transparent py-1.5 text-[16px] md:text-[17px] text-ink placeholder:text-mute focus:outline-none "
            placeholder="Ask about a project, a stack, or a role"
            maxLength={240}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="grid h-8 w-8 flex-none place-items-center rounded-full text-mute hover:bg-paper-2 hover:text-ink transition cursor-pointer"
              aria-label="Clear input"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          )}
          <button
            type="submit"
            disabled={!query.trim() || isLoading}
            className="grid h-9 w-9 flex-none place-items-center rounded-full bg-accent hover:bg-accent-hover text-white disabled:opacity-30 disabled:cursor-not-allowed transition apple-press cursor-pointer"
            aria-label="Ask AI"
          >
            {isLoading ? (
              <LoaderCircle className="h-4 w-4 animate-spin" strokeWidth={1.5} />
            ) : (
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </form>

        {/* Body */}
        <div className="grid gap-5 p-5 md:grid-cols-[0.85fr_1.35fr]">
          {/* Left: Topic Prompts */}
          <div className="flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-[12px] font-mono font-medium uppercase tracking-[0.2em] text-mute">
                  Try asking
                </p>
                {hasConversation && (
                  <button
                    type="button"
                    onClick={resetThread}
                    className="inline-flex items-center gap-1 text-[12px] text-accent hover:underline cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" strokeWidth={1.5} />
                    Reset
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {guidePrompts.map((prompt) => (
                  <button
                    key={prompt.label}
                    type="button"
                    disabled={isLoading}
                    onClick={() => void sendQuery(prompt.query)}
                    className="rounded-full border border-line bg-paper hover:border-accent/50 hover:bg-paper-2 px-3.5 py-1.5 text-[13px] text-ink transition apple-press disabled:opacity-50 cursor-pointer"
                  >
                    {prompt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Embedded Multi-turn AI Thread (non-bouncing scroll) */}
          <div
            ref={threadRef}
            className="max-h-[320px] space-y-5 overflow-y-auto overscroll-contain md:border-l md:border-line md:pl-5 [scrollbar-width:thin]"
          >
            {messages.map((msg) => {
              if (msg.role === "user") {
                return (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[85%] rounded-[1.25rem] rounded-br-[4px] bg-accent px-3.5 py-2 text-[13px] leading-[1.45] text-white">
                      {msg.content}
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={msg.id}
                  className="py-1"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-line pb-2 mb-2.5">
                    <h3 className="text-[15px] font-semibold text-ink ">
                      {msg.title || "Assistant"}
                    </h3>
                    <span className="rounded-full border border-line bg-paper px-2 py-0.5 text-[11px] font-medium text-mute">
                      {msg.poweredBy === "ai" ? "AI" : "Instant"}
                    </span>
                  </div>

                  <div
                    className="text-[14px] leading-[1.5] text-ink-2 [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:list-inside [&_p+p]:mt-2 [&_li]:leading-[1.5]"
                    dangerouslySetInnerHTML={{ __html: renderSimpleMarkdown(msg.content) }}
                  />

                  {msg.actions && msg.actions.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-3 mt-3 border-t border-line">
                      {msg.actions.map((action, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => runAction(action)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-accent hover:bg-accent-hover text-white px-3 py-1 text-[12px] font-normal  transition apple-press cursor-pointer"
                        >
                          {action.label}
                          {action.external ? (
                            <ExternalLink className="h-3 w-3" strokeWidth={1.5} />
                          ) : (
                            <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
                          )}
                        </button>
                      ))}
                    </div>
                  )}

                  {msg.suggestedQuestions && msg.suggestedQuestions.length > 0 && !isLoading && (
                    <div className="flex flex-wrap gap-1.5 pt-2.5 mt-2.5 border-t border-line">
                      {msg.suggestedQuestions.slice(0, 2).map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => void sendQuery(q)}
                          className="rounded-full border border-line bg-paper hover:border-accent/50 px-2.5 py-1 text-[11px] text-ink-2 transition cursor-pointer"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-center gap-2 text-[13px] text-mute">
                <LoaderCircle className="h-4 w-4 animate-spin text-accent" strokeWidth={1.5} />
                <span>Thinking</span>
              </div>
            )}
          </div>
        </div>
      </Bezel>
    </section>
  );
}
