import { ragKnowledgeBase } from "@/data/ragKnowledge";
import type { KnowledgeChunk } from "@/data/ragKnowledge";

export interface RAGAction {
  label: string;
  url: string;
  external?: boolean;
}

export interface RAGAnswer {
  query: string;
  title: string;
  response: string;
  matchedChunks: KnowledgeChunk[];
  actions: RAGAction[];
  suggestedQuestions: string[];
  confidence: number;
}

// Stop words to filter out noisy terms
const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "for", "from",
  "has", "he", "in", "is", "it", "its", "of", "on", "that", "the",
  "to", "was", "were", "will", "with", "the", "this", "what", "where",
  "who", "how", "tell", "me", "about", "can", "you", "show", "give",
  "does", "do", "i", "my", "your", "his", "please"
]);

// Domain-specific synonym & boost mapping
const SYNONYM_MAP: Record<string, string[]> = {
  sariv: ["sariv", "company", "venture", "startup", "platform", "civicos", "officialsariv", "founder"],
  civicos: ["civicos", "sariv", "municipal", "governance", "postgis", "gemini", "fastapi", "aadhaar", "triage", "pothole"],
  ai: ["ai", "ml", "machine", "learning", "neural", "deep", "pytorch", "llm", "openai", "gemini", "rag"],
  ml: ["ml", "machine", "learning", "scikit-learn", "pytorch", "neural", "regression", "classification", "clustering"],
  ev: ["ev", "electric", "vehicle", "charging", "load", "norway", "demand", "traffic", "regression", "deep learning"],
  ios: ["ios", "swift", "swiftui", "xcode", "mobile", "apple", "app", "covert", "defenses"],
  mobile: ["mobile", "ios", "swiftui", "react native", "expo", "app", "fasalvaidya", "traveloop"],
  crop: ["crop", "agriculture", "fasalvaidya", "leaf", "disease", "npk", "farmer", "plant"],
  resume: ["resume", "cv", "pdf", "education", "experience", "degree", "qualification"],
  contact: ["contact", "email", "reach", "hire", "collaborate", "message", "touch", "talk", "gmail", "linkedin"],
  education: ["education", "university", "parul", "btech", "degree", "cgpa", "college", "school"],
  experience: ["experience", "work", "job", "career", "covert", "defenses", "freelance", "role", "company"],
  skills: ["skills", "stack", "tech", "languages", "tools", "frameworks", "python", "swift", "react", "typescript"],
  hobbies: ["hobbies", "interests", "formula 1", "f1", "music", "indie", "rock", "filmmaking", "reading"]
};

function tokenize(text: string): string[] {
  const cleaned = text
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const words = cleaned.split(" ").filter((w) => w.length > 1 && !STOP_WORDS.has(w));
  const expanded: string[] = [];

  for (const word of words) {
    expanded.push(word);
    for (const [key, synonyms] of Object.entries(SYNONYM_MAP)) {
      if (word === key || synonyms.includes(word)) {
        expanded.push(key);
        synonyms.forEach((s) => expanded.push(s));
      }
    }
  }

  return expanded;
}

function calculateChunkScore(queryTokens: string[], chunk: KnowledgeChunk): number {
  const chunkText = [
    chunk.title,
    chunk.summary,
    chunk.content,
    ...chunk.tags,
    chunk.category
  ].join(" ").toLowerCase();

  let score = 0;
  const tokenSet = new Set(queryTokens);

  // Exact tag match bonus
  chunk.tags.forEach((tag) => {
    if (tokenSet.has(tag.toLowerCase())) {
      score += 15;
    }
  });

  // Title match bonus
  const titleTokens = tokenize(chunk.title);
  titleTokens.forEach((tt) => {
    if (tokenSet.has(tt)) {
      score += 8;
    }
  });

  // Summary & Content keyword frequency
  queryTokens.forEach((token) => {
    const regex = new RegExp(`\\b${token}\\b`, "gi");
    const matches = (chunkText.match(regex) || []).length;
    if (matches > 0) {
      score += Math.min(matches * 2, 20);
    }
  });

  // Specific high-intent boosting
  if (tokenSet.has("sariv") && chunk.category === "sariv") score += 30;
  if (tokenSet.has("civicos") && (chunk.category === "civicos" || chunk.id === "civicos-architecture")) score += 30;
  if ((tokenSet.has("ev") || tokenSet.has("charging")) && chunk.id === "ml-ev-charging") score += 30;
  if ((tokenSet.has("fasalvaidya") || tokenSet.has("crop")) && chunk.id === "ml-fasalvaidya") score += 30;
  if ((tokenSet.has("covert") || tokenSet.has("swiftui") || tokenSet.has("ios")) && chunk.id === "mobile-covert") score += 25;
  if (tokenSet.has("contact") || tokenSet.has("email") || tokenSet.has("hire")) {
    if (chunk.category === "contact") score += 30;
  }
  if (tokenSet.has("resume") || tokenSet.has("cv")) {
    if (chunk.category === "education" || chunk.category === "experience") score += 20;
  }

  return score;
}

export class RAGEngine {
  private knowledge: KnowledgeChunk[];

  constructor(knowledge: KnowledgeChunk[] = ragKnowledgeBase) {
    this.knowledge = knowledge;
  }

  /**
   * Retrieves the most relevant knowledge chunks for a given natural language query.
   */
  public retrieve(query: string, topK: number = 3): { chunk: KnowledgeChunk; score: number }[] {
    const queryTokens = tokenize(query);
    if (queryTokens.length === 0) {
      // Return top priority chunks (SARIV, Bio, CivicOS)
      return this.knowledge.slice(0, topK).map((chunk) => ({ chunk, score: 10 }));
    }

    const scored = this.knowledge.map((chunk) => ({
      chunk,
      score: calculateChunkScore(queryTokens, chunk)
    }));

    scored.sort((a, b) => b.score - a.score);
    return scored.filter((item) => item.score > 0).slice(0, topK);
  }

  /**
   * Synthesizes an intelligent, context-grounded conversational response for the user.
   */
  public answer(rawQuery: string): RAGAnswer {
    const trimmed = rawQuery.trim();
    if (!trimmed) {
      return {
        query: "",
        title: "How can I help you explore Dhruval's portfolio?",
        response: `Welcome! I am **Dhruval's AI Assistant & SARIV Knowledge Guide**. 

You can ask me anything about:
- **SARIV & CivicOS**: Municipal AI operating systems, GovTech architecture, and vision.
- **Deep Learning & ML**: Predicting EV Charging Loads (PyTorch), FasalVaidya crop diagnostics.
- **iOS & Mobile**: SwiftUI freelance development at Covert Defenses, Traveloop, NexaBrew.
- **Technical Stack**: Swift, Python, PyTorch, React, Next.js, FastAPI, PostGIS, SQL.
- **Contact & Inquiries**: Emailing Dhruval or reaching out to official SARIV channels.`,
        matchedChunks: [],
        actions: [
          { label: "Explore SARIV", url: "#sariv" },
          { label: "View Projects", url: "#projects" },
          { label: "Open Resume", url: "#resume" },
          { label: "Contact Dhruval", url: "#contact" }
        ],
        suggestedQuestions: [
          "Tell me about SARIV and CivicOS",
          "What is the EV charging load prediction project?",
          "What iOS development work has Dhruval done?",
          "How can I get in touch with Dhruval or SARIV?"
        ],
        confidence: 1.0
      };
    }

    const results = this.retrieve(trimmed, 3);
    const topResult = results[0];

    // Build collective actions from matched chunks
    const actionMap = new Map<string, RAGAction>();
    results.forEach(({ chunk }) => {
      if (chunk.links) {
        chunk.links.forEach((link) => {
          if (!actionMap.has(link.url)) {
            actionMap.set(link.url, link);
          }
        });
      }
    });

    const actions = Array.from(actionMap.values()).slice(0, 4);

    // If query has low confidence, provide general fallback with guidance
    if (!topResult || topResult.score < 3) {
      return {
        query: trimmed,
        title: "I couldn't find an exact match",
        response: `I searched across Dhruval's background, SARIV projects, deep learning research, and iOS experience, but couldn't find a direct record for "${trimmed}".

You can explore the key sections below or send a message directly using the contact form or email.`,
        matchedChunks: [],
        actions: [
          { label: "SARIV Platform", url: "#sariv" },
          { label: "View All Projects", url: "#projects" },
          { label: "Contact Form", url: "#contact" },
          { label: "Email Directly", url: "mailto:dhruvalbhinsara460@gmail.com", external: true }
        ],
        suggestedQuestions: [
          "What is SARIV?",
          "Tell me about CivicOS",
          "What are Dhruval's strongest ML projects?",
          "What is Dhruval's tech stack?"
        ],
        confidence: 0.2
      };
    }

    // Synthesize structured markdown response
    const primary = topResult.chunk;
    let synthesizedText = `${primary.content}`;

    // If secondary chunk has high relevance, append key context
    if (results.length > 1 && results[1].score >= topResult.score * 0.6) {
      const secondary = results[1].chunk;
      synthesizedText += `\n\n---\n\n### Related Context: ${secondary.title}\n${secondary.summary}`;
    }

    // Generate dynamic follow-up suggested questions based on matched category
    const suggestedQuestions = this.getFollowUps(primary.category);

    return {
      query: trimmed,
      title: primary.title,
      response: synthesizedText,
      matchedChunks: results.map((r) => r.chunk),
      actions,
      suggestedQuestions,
      confidence: Math.min(topResult.score / 50, 1.0)
    };
  }

  private getFollowUps(category: KnowledgeChunk["category"]): string[] {
    switch (category) {
      case "sariv":
      case "civicos":
        return [
          "How does CivicOS use PostGIS & Gemini 2.5?",
          "What is the zero-knowledge Aadhaar verification in CivicOS?",
          "How can I contact SARIV for enterprise inquiries?",
          "What other ML and mobile projects has Dhruval built?"
        ];
      case "ml_projects":
        return [
          "How did the EV Charging model achieve a 5.5% error reduction?",
          "Tell me about FasalVaidya AI crop health detection",
          "What is SARIV and CivicOS?",
          "What is Dhruval's experience with PyTorch and LLMs?"
        ];
      case "mobile_projects":
      case "experience":
        return [
          "Tell me about Dhruval's work at Covert Defenses",
          "What mobile apps has Dhruval shipped?",
          "Tell me about SARIV and CivicOS",
          "Where can I view Dhruval's resume?"
        ];
      case "analytics":
        return [
          "What datasets were analyzed in the E-commerce Funnel project?",
          "What are Dhruval's SQL and Power BI skills?",
          "Tell me about SARIV",
          "How can I contact Dhruval?"
        ];
      case "contact":
        return [
          "What is the official SARIV email address?",
          "Where is Dhruval located and what roles is he open to?",
          "Tell me about CivicOS",
          "Download Dhruval's resume"
        ];
      default:
        return [
          "Tell me about SARIV & CivicOS",
          "What are Dhruval's featured projects?",
          "What is Dhruval's tech stack?",
          "How can I reach out to Dhruval?"
        ];
    }
  }
}

// Export singleton instance for app-wide use
export const ragEngine = new RAGEngine();
