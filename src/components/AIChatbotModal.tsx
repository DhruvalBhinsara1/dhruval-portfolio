import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Copy,
  ExternalLink,
  RefreshCw,
  Send,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { ragEngine } from "@/lib/ragEngine";
import type { RAGAction } from "@/lib/ragEngine";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  title?: string;
  actions?: RAGAction[];
  suggestedQuestions?: string[];
  timestamp: string;
}

interface AIChatbotModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
}

const STARTER_PROMPTS = [
  { label: "✨ Tell me about SARIV & CivicOS", query: "Tell me about SARIV and CivicOS" },
  { label: "⚡ PyTorch EV Charging Model", query: "How does the EV charging load prediction model work?" },
  { label: "📱 iOS Experience & SwiftUI", query: "What is Dhruval's experience with iOS and Covert Defenses?" },
  { label: "🌿 FasalVaidya Crop AI", query: "Tell me about FasalVaidya AI crop diagnostics" },
  { label: "🛠️ Full Tech Stack", query: "What is Dhruval's complete tech stack and skills?" },
  { label: "📬 Contact Dhruval & SARIV", query: "How can I contact Dhruval or SARIV?" },
];

export default function AIChatbotModal({ isOpen, onClose, initialQuery }: AIChatbotModalProps) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "welcome-msg",
      role: "assistant",
      title: "Dhruval AI & SARIV Knowledge Assistant",
      content: `Hello! I am **Dhruval's AI Assistant**, powered by real-time RAG (Retrieval-Augmented Generation).

I have full context on Dhruval's engineering background, **SARIV**, **CivicOS**, machine learning research, iOS projects, education at Parul University, and technical skills.

Feel free to ask any question or select a topic below!`,
      actions: [
        { label: "Explore SARIV", url: "#sariv" },
        { label: "View Projects", url: "#projects" },
        { label: "Open Resume", url: "#resume" },
      ],
      suggestedQuestions: [
        "What is SARIV and what does it build?",
        "Tell me about CivicOS architecture",
        "What is the EV charging load prediction project?",
        "What iOS apps has Dhruval built?",
      ],
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSend = useCallback(async (queryText?: string) => {
    const text = (queryText || input).trim();
    if (!text || isTyping) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate natural AI thinking & RAG retrieval synthesis
    setTimeout(() => {
      const ragResult = ragEngine.answer(text);

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        title: ragResult.title,
        content: ragResult.response,
        actions: ragResult.actions,
        suggestedQuestions: ragResult.suggestedQuestions,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 450);
  }, [input, isTyping]);

  // Auto-scroll on new message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [messages, isOpen, isTyping]);

  // Handle initial query if provided
  useEffect(() => {
    if (isOpen && initialQuery) {
      handleSend(initialQuery);
    }
  }, [isOpen, initialQuery, handleSend]);

  // Keyboard shortcut: Escape to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleActionClick = (action: RAGAction) => {
    if (action.external || action.url.startsWith("http") || action.url.startsWith("mailto:")) {
      window.open(action.url, "_blank", "noopener,noreferrer");
      return;
    }

    if (action.url.startsWith("#")) {
      const sectionId = action.url.replace("#", "");
      onClose();
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = Math.max(el.getBoundingClientRect().top + window.scrollY - 70, 0);
          window.scrollTo({ top, behavior: "smooth" });
        }
      }, 200);
    }
  };

  const handleCopyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMsgId(id);
    setTimeout(() => setCopiedMsgId(null), 2000);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: "assistant",
        title: "Chat Reset",
        content: "Chat history cleared. What would you like to explore next about Dhruval's portfolio or SARIV?",
        actions: [
          { label: "Explore SARIV", url: "#sariv" },
          { label: "View Projects", url: "#projects" },
        ],
        suggestedQuestions: STARTER_PROMPTS.map((p) => p.query),
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ type: "spring", damping: 26, stiffness: 320 }}
          className="relative flex flex-col w-full max-w-3xl h-[88vh] max-h-[820px] rounded-[1.75rem] border border-black/10 bg-white/95 text-gray-950 shadow-[0_25px_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="AI Portfolio Assistant"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-black/10 bg-white/80 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-tr from-amber-500 via-orange-500 to-rose-500 text-white shadow-md">
                <Bot className="h-5 w-5" />
                <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-950 flex items-center gap-1.5">
                  Dhruval AI Guide
                  <span className="rounded-full bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700">
                    RAG v2.5
                  </span>
                </h3>
                <p className="text-xs text-gray-500">
                  Full context on Dhruval Bhinsara & SARIV Ecosystem
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleResetChat}
                className="grid h-8 w-8 place-items-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
                title="Reset chat"
                aria-label="Reset chat"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="grid h-8 w-8 place-items-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-gradient-to-b from-gray-50/50 via-white to-gray-50/30 [scrollbar-width:thin]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "assistant" && (
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gray-950 text-white shadow-sm mt-0.5">
                    <Sparkles className="h-4 w-4 text-amber-400" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] sm:max-w-[80%] rounded-2xl p-4 sm:p-5 shadow-sm text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-gray-950 text-white rounded-br-none"
                      : "bg-white border border-black/10 text-gray-800 rounded-bl-none ring-1 ring-black/5"
                  }`}
                >
                  {msg.role === "assistant" && msg.title && (
                    <div className="flex items-center justify-between gap-2 border-b border-black/5 pb-2 mb-3">
                      <span className="font-bold text-xs uppercase tracking-wider text-gray-500">
                        {msg.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyMessage(msg.id, msg.content)}
                        className="text-gray-400 hover:text-gray-700 transition"
                        title="Copy response"
                      >
                        {copiedMsgId === msg.id ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  )}

                  {/* Render content paragraphs & basic markdown */}
                  <div className="space-y-2 whitespace-pre-wrap font-normal">
                    {msg.content}
                  </div>

                  {/* Action Link Pills */}
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-black/5">
                      {msg.actions.map((act, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => handleActionClick(act)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-gray-950 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-gray-800 cursor-pointer"
                        >
                          {act.label}
                          {act.external ? (
                            <ExternalLink className="h-3 w-3" />
                          ) : (
                            <ArrowRight className="h-3 w-3" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Suggested Follow-up Questions */}
                  {msg.suggestedQuestions && msg.suggestedQuestions.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-black/5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                        Suggested Inquiries:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.suggestedQuestions.map((q, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleSend(q)}
                            className="text-left rounded-lg border border-black/10 bg-gray-50 hover:bg-gray-100 hover:border-gray-400 px-2.5 py-1 text-xs text-gray-700 transition cursor-pointer"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-2 text-[10px] text-gray-400 text-right">
                    {msg.timestamp}
                  </div>
                </div>

                {msg.role === "user" && (
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-amber-500 text-gray-950 font-bold text-xs shadow-sm mt-0.5">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-3">
                <div className="grid h-8 w-8 place-items-center rounded-xl bg-gray-950 text-white shadow-sm">
                  <Sparkles className="h-4 w-4 text-amber-400 animate-spin" />
                </div>
                <div className="rounded-2xl rounded-bl-none border border-black/10 bg-white p-4 shadow-sm text-xs text-gray-500 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
                  <span>Searching SARIV & Dhruval knowledge base...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Starter Prompts Strip */}
          <div className="px-4 py-2 border-t border-black/5 bg-gray-50/70 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider shrink-0">
                Quick:
              </span>
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt.label}
                  type="button"
                  onClick={() => handleSend(prompt.query)}
                  className="whitespace-nowrap rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-medium text-gray-700 hover:border-gray-950 hover:text-gray-950 transition shadow-2xs cursor-pointer"
                >
                  {prompt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input Bar */}
          <div className="p-3 sm:p-4 border-t border-black/10 bg-white">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about SARIV, CivicOS, ML projects, iOS, or contact..."
                maxLength={300}
                className="flex-1 bg-gray-100/80 border border-black/10 rounded-xl px-4 py-3 text-sm text-gray-950 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="flex items-center justify-center h-11 w-11 rounded-xl bg-gray-950 text-white shadow-md hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            <div className="flex items-center justify-between px-1 mt-2 text-[11px] text-gray-400">
              <span>Press Enter to send • Powered by SARIV RAG</span>
              <span className="hidden sm:inline">Escape to close</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
