import { ragEngine } from "@/lib/ragEngine";
import type { RAGAction, RAGAnswer } from "@/lib/ragEngine";

export interface ConversationTurn {
  role: "user" | "assistant";
  content: string;
}

export interface PortfolioAIResult {
  query: string;
  title: string;
  response: string;
  actions: RAGAction[];
  suggestedQuestions: string[];
  poweredBy: "ai" | "local";
  model?: string;
}

function getChatEndpoint(): string {
  return "/api/chat";
}

export async function askPortfolioAI(
  query: string,
  history: ConversationTurn[] = []
): Promise<PortfolioAIResult> {
  const ragResult: RAGAnswer = ragEngine.answer(query);

  try {
    const response = await fetch(getChatEndpoint(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query,
        context: ragResult.matchedChunks.map((chunk) => ({
          title: chunk.title,
          summary: chunk.summary,
          content: chunk.content,
        })),
        history,
      }),
    });

    if (!response.ok) {
      return {
        query,
        title: ragResult.title,
        response: ragResult.response,
        actions: ragResult.actions,
        suggestedQuestions: ragResult.suggestedQuestions,
        poweredBy: "local",
      };
    }

    const data = (await response.json()) as { answer?: string; model?: string };
    if (!data.answer) {
      return {
        query,
        title: ragResult.title,
        response: ragResult.response,
        actions: ragResult.actions,
        suggestedQuestions: ragResult.suggestedQuestions,
        poweredBy: "local",
      };
    }

    return {
      query,
      title: ragResult.title,
      response: data.answer,
      actions: ragResult.actions,
      suggestedQuestions: ragResult.suggestedQuestions,
      poweredBy: "ai",
      model: data.model,
    };
  } catch {
    return {
      query,
      title: ragResult.title,
      response: ragResult.response,
      actions: ragResult.actions,
      suggestedQuestions: ragResult.suggestedQuestions,
      poweredBy: "local",
    };
  }
}
