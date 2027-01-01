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
  sariv: ["sariv", "company", "studio", "venture", "startup", "platform", "officialsariv", "founder", "services"],
  civicos: ["civicos", "municipal", "governance", "postgis", "gemini", "fastapi", "aadhaar", "triage", "pothole", "complaint"],
  rivacut: ["rivacut", "freeflow", "screen", "recording", "demo", "macos", "zoom", "video", "mcp"],
  nexabrew: ["nexabrew", "pos", "cafe", "restaurant", "order", "terminal"],
  ai: ["ai", "ml", "machine", "learning", "neural", "deep", "pytorch", "llm", "openai", "gemini", "rag"],
  ml: ["ml", "machine", "learning", "scikit-learn", "pytorch", "neural", "regression", "classification", "clustering", "models"],
  ev: ["ev", "electric", "vehicle", "charging", "load", "norway", "demand", "traffic", "regression", "deep learning"],
  ios: ["ios", "swift", "swiftui", "xcode", "mobile", "apple", "app", "core", "defenses"],
  mobile: ["mobile", "ios", "swiftui", "react native", "expo", "app", "fasalvaidya", "traveloop"],
  crop: ["crop", "agriculture", "fasalvaidya", "leaf", "disease", "npk", "farmer", "plant"],
  resume: ["resume", "cv", "pdf", "education", "experience", "degree", "qualification"],
  contact: ["contact", "email", "reach", "hire", "collaborate", "message", "touch", "talk", "gmail", "linkedin"],
  education: ["education", "university", "parul", "btech", "degree", "cgpa", "college", "school"],
  experience: ["experience", "work", "job", "career", "core", "defenses", "shivaiverse", "freelance", "role", "company"],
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
  if ((tokenSet.has("rivacut") || tokenSet.has("freeflow")) && chunk.id === "freeflow-overview") score += 50;
  if (tokenSet.has("civicos") && (chunk.id === "civicos-architecture" || chunk.category === "civicos")) score += 45;
  if (tokenSet.has("nexabrew") && chunk.id === "web-nexabrew") score += 45;
  // Large boost: "ai" in a query expands to many ML terms and scores those chunks near 400.
  if (["n8n", "inbox", "chatbot", "agent", "agents"].some((w) => tokenSet.has(w)) && chunk.id === "ai-inbox-assistant") score += 500;
  if ((tokenSet.has("sariv") || tokenSet.has("studio")) && !tokenSet.has("rivacut") && !tokenSet.has("freeflow") && !tokenSet.has("civicos") && !tokenSet.has("nexabrew") && chunk.id === "sariv-overview") score += 45;
  if ((tokenSet.has("ev") || tokenSet.has("charging")) && chunk.id === "ml-ev-charging") score += 40;
  if ((tokenSet.has("fasalvaidya") || tokenSet.has("crop")) && chunk.id === "ml-fasalvaidya") score += 40;
  if ((tokenSet.has("covert") || tokenSet.has("swiftui") || tokenSet.has("ios") || tokenSet.has("defenses")) && chunk.id === "mobile-covert") score += 35;
  if (tokenSet.has("contact") || tokenSet.has("email") || tokenSet.has("hire")) {
    if (chunk.category === "contact") score += 35;
  }
  if (tokenSet.has("resume") || tokenSet.has("cv")) {
    if (chunk.category === "education" || chunk.category === "experience") score += 25;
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
        title: "What would you like to know?",
        response: `Ask about Dhruval's work, projects, or background:
- **ML & Data Science** — hotel cancellation classifier, EV load prediction, funnel analytics
- **AI & Full-Stack** — CivicOS (FastAPI + PostGIS + Gemini), FasalVaidya, NexaBrew
- **Experience** — AI/ML Engineer Intern at ShivAIverse, iOS engineering at Core Defenses
- **Education & Stack** — B.Tech CSE (Parul University, 2028), Python, PyTorch, Swift, SQL`,
        matchedChunks: [],
        actions: [
          { label: "Experience", url: "#experience" },
          { label: "View Projects", url: "#projects" },
          { label: "Open Resume", url: "#resume" },
          { label: "Contact", url: "#contact" }
        ],
        suggestedQuestions: [
          "What are Dhruval's PyTorch and ML projects?",
          "Tell me about ShivAIverse and Core Defenses",
          "What is the E-commerce Funnel Analysis project?",
          "How can I contact Dhruval?"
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
        title: "No exact match",
        response: `Couldn't find anything specific for "${trimmed}". Try asking about ML projects, ShivAIverse, Core Defenses, iOS work, or contact info.`,
        matchedChunks: [],
        actions: [
          { label: "Experience", url: "#experience" },
          { label: "View All Projects", url: "#projects" },
          { label: "Contact Form", url: "#contact" },
          { label: "Email Directly", url: "mailto:dhruvalbhinsara460@gmail.com", external: true }
        ],
        suggestedQuestions: [
          "What are Dhruval's strongest ML projects?",
          "Tell me about ShivAIverse and Core Defenses",
          "What is Dhruval's tech stack?",
          "How can I contact Dhruval?"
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
          "Tell me about CivicOS architecture",
          "What are Dhruval's PyTorch projects?",
          "Tell me about ShivAIverse and Core Defenses",
          "What is Dhruval's tech stack?"
        ];
      case "ml_projects":
        return [
          "How did the Hotel Booking model achieve 83.9% accuracy?",
          "How did the EV Charging model reduce test MSE?",
          "Tell me about FasalVaidya AI crop health detection",
          "What is Dhruval's experience at ShivAIverse?"
        ];
      case "mobile_projects":
      case "experience":
        return [
          "Tell me about Dhruval's work at Core Defenses",
          "What did Dhruval build at ShivAIverse?",
          "What mobile apps has Dhruval shipped?",
          "Where can I view Dhruval's resume?"
        ];
      case "analytics":
        return [
          "What was analyzed in the E-commerce Funnel project?",
          "What are Dhruval's SQL and Python skills?",
          "What PyTorch models has Dhruval built?",
          "How can I contact Dhruval?"
        ];
      case "contact":
        return [
          "Where is Dhruval located and what roles is he open to?",
          "What are Dhruval's featured ML projects?",
          "Tell me about Dhruval's education and CGPA",
          "Download Dhruval's resume"
        ];
      default:
        return [
          "What are Dhruval's featured projects?",
          "Tell me about ShivAIverse and Core Defenses",
          "What is Dhruval's tech stack?",
          "How can I reach out to Dhruval?"
        ];
    }
  }
}

// Export singleton instance for app-wide use
export const ragEngine = new RAGEngine();
