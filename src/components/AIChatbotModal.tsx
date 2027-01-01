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
  User,
  X,
} from "lucide-react";
import { askPortfolioAI } from "@/lib/aiClient";
import type { RAGAction } from "@/lib/ragEngine";
import { renderSimpleMarkdown } from "@/lib/simpleMarkdown";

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
  { label: "SARIV & CivicOS", query: "Tell me about SARIV and CivicOS" },
  { label: "EV Charging PyTorch Model", query: "How does the EV charging load prediction model work?" },
  { label: "iOS & SwiftUI Development", query: "What is Dhruval's experience with iOS and Core Defenses?" },
  { label: "FasalVaidya Crop AI", query: "Tell me about FasalVaidya AI crop diagnostics" },
  { label: "Technical Stack", query: "What is Dhruval's complete tech stack and skills?" },
  { label: "Contact & Inquiries", query: "How can I contact Dhruval or SARIV?" },
];

export default function AIChatbotModal({ isOpen, onClose, initialQuery }: AIChatbotModalProps) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "welcome-msg",
      role: "assistant",
      title: "Assistant",
      content: `Hey! I can answer questions about Dhruval's background, his studio **SARIV** (CiteSlip, Rivacut, Vuelta, CivicOS), ML projects like the **EV charging load model**, and **iOS development** work.

What would you like to explore?`,
      actions: [
        { label: "SARIV Studio", url: "#sariv" },
        { label: "Projects", url: "#projects" },
        { label: "Resume", url: "#resume" },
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

    const history = messages
      .filter((m) => m.id !== "welcome-msg")
      .slice(-6)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    const aiResult = await askPortfolioAI(text, history);

    const assistantMsg: ChatMessage = {
      id: `assistant-${Date.now()}`,
      role: "assistant",
      title: aiResult.title,
      content: aiResult.response,
      actions: aiResult.actions,
      suggestedQuestions: aiResult.suggestedQuestions,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, assistantMsg]);
    setIsTyping(false);
  }, [input, isTyping, messages]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [messages, isOpen, isTyping]);

  useEffect(() => {
    if (isOpen && initialQuery) {
      handleSend(initialQuery);
    }
  }, [isOpen, initialQuery, handleSend]);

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
      }, 150);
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
        title: "Assistant",
        content: "Conversation reset. What would you like to explore regarding Dhruval's background or SARIV?",
        actions: [
          { label: "SARIV Platform", url: "#sariv" },
          { label: "Projects", url: "#projects" },
        ],
        suggestedQuestions: STARTER_PROMPTS.map((p) => p.query),
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8 bg-black/40 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
          className="relative flex flex-col w-full max-w-3xl h-[86vh] max-h-[800px] rounded-[18px] border border-[#e0e0e0] bg-[#ffffff] text-[#1d1d1f] shadow-2xl overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Dhruval AI Assistant"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#f0f0f0] bg-[#ffffff]">
            <div className="flex items-center gap-3">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-[#1d1d1f] text-white">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-[17px] font-semibold text-[#1d1d1f] tracking-[-0.374px] leading-tight">
                  Portfolio Assistant
                </h3>
                <p className="text-[12px] text-[#7a7a7a] tracking-[-0.12px]">
                  Answers from portfolio data
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleResetChat}
                className="grid h-8 w-8 place-items-center rounded-full text-[#7a7a7a] hover:bg-[#f5f5f7] hover:text-[#1d1d1f] transition apple-press"
                title="Reset conversation"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="grid h-8 w-8 place-items-center rounded-full text-[#7a7a7a] hover:bg-[#f5f5f7] hover:text-[#1d1d1f] transition apple-press"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 bg-[#fafafc]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "assistant" && (
                  <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#1d1d1f] text-white mt-1">
                    <Bot className="h-3.5 w-3.5" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] sm:max-w-[80%] rounded-[18px] p-4 text-[15px] sm:text-[16px] leading-[1.47] tracking-[-0.374px] ${
                    msg.role === "user"
                      ? "bg-[#0066cc] text-white rounded-br-[4px]"
                      : "bg-[#ffffff] border border-[#e0e0e0] text-[#1d1d1f] rounded-bl-[4px]"
                  }`}
                >
                  {msg.role === "assistant" && msg.title && (
                    <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] pb-2 mb-2">
                      <span className="font-semibold text-[12px] uppercase tracking-[0.12em] text-[#7a7a7a]">
                        {msg.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyMessage(msg.id, msg.content)}
                        className="text-[#7a7a7a] hover:text-[#1d1d1f] transition"
                        title="Copy text"
                      >
                        {copiedMsgId === msg.id ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#0066cc]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  )}

                  <div
                    className="space-y-1.5 font-normal [&_strong]:font-semibold [&_ul]:text-[14px] [&_p]:text-[15px] [&_p]:leading-[1.47] [&_li]:leading-[1.47]"
                    dangerouslySetInnerHTML={{ __html: renderSimpleMarkdown(msg.content) }}
                  />

                  {/* Actions */}
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-[#f0f0f0]">
                      {msg.actions.map((act, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => handleActionClick(act)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#0066cc] hover:bg-[#0071e3] text-white px-3.5 py-1.5 text-[13px] font-normal tracking-[-0.224px] transition apple-press"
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

                  {/* Suggested questions */}
                  {msg.suggestedQuestions && msg.suggestedQuestions.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-[#f0f0f0]">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7a7a7a] mb-2">
                        Related Inquiries
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.suggestedQuestions.map((q, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleSend(q)}
                            className="text-left rounded-full border border-[#e0e0e0] bg-[#fafafc] hover:bg-[#f5f5f7] px-3 py-1 text-[13px] text-[#1d1d1f] transition apple-press"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {msg.role === "user" && (
                  <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#f5f5f7] text-[#1d1d1f] mt-1">
                    <User className="h-3.5 w-3.5" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-3">
                <div className="grid h-7 w-7 place-items-center rounded-full bg-[#1d1d1f] text-white">
                  <Bot className="h-3.5 w-3.5" />
                </div>
                <div className="rounded-[18px] rounded-bl-[4px] border border-[#e0e0e0] bg-[#ffffff] px-4 py-2.5 text-[13px] text-[#7a7a7a] flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0066cc] animate-pulse" />
                  <span>Thinking...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Starter Chips */}
          <div className="px-5 py-2.5 border-t border-[#f0f0f0] bg-[#f5f5f7] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold text-[#7a7a7a] uppercase tracking-wider shrink-0">
                Suggested:
              </span>
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt.label}
                  type="button"
                  onClick={() => handleSend(prompt.query)}
                  className="whitespace-nowrap rounded-full border border-[#e0e0e0] bg-[#ffffff] px-3 py-1 text-[13px] text-[#1d1d1f] hover:border-[#0066cc] transition apple-press"
                >
                  {prompt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input Bar */}
          <div className="p-4 border-t border-[#f0f0f0] bg-[#ffffff]">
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
                placeholder="Ask about SARIV, CivicOS, ML research, iOS, or contact..."
                maxLength={300}
                className="flex-1 bg-[#f5f5f7] border border-[#e0e0e0] rounded-full px-5 py-2.5 text-[15px] text-[#1d1d1f] placeholder:text-[#7a7a7a] focus:outline-none focus:border-[#0066cc] focus:bg-[#ffffff] transition"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="grid place-items-center h-10 w-10 rounded-full bg-[#0066cc] hover:bg-[#0071e3] text-white disabled:opacity-30 disabled:cursor-not-allowed transition apple-press"
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
