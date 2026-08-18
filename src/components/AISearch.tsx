import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Bot, ExternalLink, FileText, Mail, MessageSquare, Sparkles, X } from "lucide-react";
import { guidePrompts } from "@/data/portfolio";
import { ragEngine } from "@/lib/ragEngine";
import type { RAGAction, RAGAnswer } from "@/lib/ragEngine";
import AIChatbotModal from "./AIChatbotModal";

export default function AISearch() {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalInitialQuery, setModalInitialQuery] = useState<string | undefined>(undefined);

  const response: RAGAnswer = useMemo(() => {
    return ragEngine.answer(submittedQuery || query);
  }, [query, submittedQuery]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (query.trim()) {
      setSubmittedQuery(query.trim());
    }
  };

  const selectPrompt = (promptQuery: string) => {
    setQuery(promptQuery);
    setSubmittedQuery(promptQuery);
  };

  const clearSearch = () => {
    setQuery("");
    setSubmittedQuery("");
  };

  const openChatWithQuery = (customQuery?: string) => {
    setModalInitialQuery(customQuery || query || "Tell me about SARIV and CivicOS");
    setIsModalOpen(true);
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
        const top = Math.max(el.getBoundingClientRect().top + window.scrollY - 70, 0);
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <AIChatbotModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialQuery={modalInitialQuery}
      />

      <section className="w-full max-w-5xl mx-auto px-4" aria-label="Portfolio RAG AI Guide">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="rounded-[1.75rem] border border-black/10 bg-white/80 shadow-[0_24px_70px_rgba(15,23,42,0.10)] backdrop-blur-xl"
        >
          {/* Search Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-3 border-b border-black/10 px-4 py-3 md:px-5"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600">
              <Sparkles className="h-4 w-4" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setSubmittedQuery("");
              }}
              className="min-w-0 flex-1 bg-transparent py-2.5 text-base text-gray-950 placeholder:text-gray-500 focus:outline-none md:text-lg"
              placeholder="Ask about SARIV, CivicOS, ML research, iOS development, or skills..."
              maxLength={180}
            />
            {query && (
              <button
                type="button"
                onClick={clearSearch}
                className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition hover:bg-black/5 hover:text-gray-900 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            <button
              type="submit"
              className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-gray-950 text-white shadow-lg transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              disabled={!query.trim()}
              aria-label="Ask RAG Guide"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </form>

          {/* Body with Prompts & Live RAG Context */}
          <div className="grid gap-5 p-4 md:grid-cols-[0.85fr_1.4fr] md:p-5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                  Featured Topics
                </p>
                <button
                  type="button"
                  onClick={() => openChatWithQuery()}
                  className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 hover:text-amber-800 transition cursor-pointer"
                >
                  <Bot className="h-3.5 w-3.5" />
                  Full Chat View
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {guidePrompts.map((prompt) => (
                  <button
                    key={prompt.label}
                    type="button"
                    onClick={() => selectPrompt(prompt.query)}
                    className="rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs md:text-sm font-medium text-gray-800 shadow-2xs transition hover:-translate-y-0.5 hover:border-gray-900 hover:text-gray-950 cursor-pointer"
                  >
                    {prompt.label}
                  </button>
                ))}
              </div>

              {/* Instant Chat launcher tile */}
              <div className="mt-4 rounded-xl border border-amber-500/20 bg-amber-50/60 p-3.5">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                  <MessageSquare className="h-4 w-4 text-amber-600" />
                  <span>Ask the RAG Assistant Anything</span>
                </div>
                <p className="mt-1 text-xs text-amber-800/80 leading-relaxed">
                  Real-time knowledge retrieval on SARIV architecture, GovTech platforms, and code repositories.
                </p>
                <button
                  type="button"
                  onClick={() => openChatWithQuery()}
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-amber-700 transition cursor-pointer"
                >
                  <Bot className="h-3.5 w-3.5" />
                  Launch Interactive Chatbot
                </button>
              </div>
            </div>

            {/* Dynamic Synthesized RAG Card */}
            <motion.div
              key={`${response.title}-${submittedQuery || query}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl bg-white/90 p-4 sm:p-5 shadow-sm ring-1 ring-black/5 flex flex-col justify-between"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-black/5 pb-2">
                  <h3 className="text-base sm:text-lg font-bold text-gray-950">
                    {response.title}
                  </h3>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    Knowledge Grounded
                  </span>
                </div>

                <div className="text-xs sm:text-sm leading-relaxed text-gray-700 whitespace-pre-wrap max-h-56 overflow-y-auto [scrollbar-width:thin]">
                  {response.response}
                </div>

                {/* Actions */}
                {response.actions && response.actions.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-black/5">
                    {response.actions.map((action, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => runAction(action)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-gray-950 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-gray-800 cursor-pointer"
                      >
                        {action.label}
                        {action.external ? (
                          <ExternalLink className="h-3 w-3" />
                        ) : (
                          <ArrowRight className="h-3 w-3" />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Follow-up question chips */}
              {response.suggestedQuestions && response.suggestedQuestions.length > 0 && (
                <div className="mt-4 pt-3 border-t border-black/5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                    Related questions:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {response.suggestedQuestions.slice(0, 2).map((q, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => selectPrompt(q)}
                        className="rounded-md border border-black/10 bg-gray-50 px-2 py-1 text-[11px] text-gray-700 hover:bg-white hover:border-gray-950 transition cursor-pointer text-left"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>

        {/* Global Quick Action Chips */}
        <div className="mt-3 flex flex-wrap justify-center gap-2.5 text-xs text-gray-600">
          <button
            type="button"
            onClick={() => runAction({ label: "SARIV", url: "#sariv" })}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1.5 shadow-2xs ring-1 ring-black/5 transition hover:bg-white cursor-pointer font-semibold text-gray-900"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            SARIV Section
          </button>
          <button
            type="button"
            onClick={() => openChatWithQuery()}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1.5 shadow-2xs ring-1 ring-black/5 transition hover:bg-white cursor-pointer font-semibold text-gray-900"
          >
            <Bot className="h-3.5 w-3.5 text-orange-500" />
            AI Chatbot
          </button>
          <button
            type="button"
            onClick={() => runAction({ label: "Resume", url: "#resume" })}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1.5 shadow-2xs ring-1 ring-black/5 transition hover:bg-white cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </button>
          <button
            type="button"
            onClick={() => runAction({ label: "Contact", url: "#contact" })}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1.5 shadow-2xs ring-1 ring-black/5 transition hover:bg-white cursor-pointer"
          >
            <Mail className="h-3.5 w-3.5" />
            Contact
          </button>
        </div>
      </section>
    </>
  );
}
