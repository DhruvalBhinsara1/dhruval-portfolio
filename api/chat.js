// Vercel serverless function for RAG-grounded portfolio AI search & chat
const MAX_QUERY_LENGTH = 500;
const MAX_HISTORY_ITEMS = 8;

function sanitizeText(value, maxLen) {
  return String(value ?? "").trim().slice(0, maxLen);
}

function buildSystemPrompt(contextChunks) {
  const contextText = Array.isArray(contextChunks) && contextChunks.length > 0
    ? contextChunks
        .slice(0, 4)
        .map((c, idx) => `[Source ${idx + 1}: ${sanitizeText(c.title, 120)}]\n${sanitizeText(c.content || c.summary, 1500)}`)
        .join("\n\n")
    : "No specific portfolio chunks matched.";

  return `You are Dhruval Bhinsara's portfolio assistant. Answer visitor, recruiter, and engineering questions clearly, concisely, and truthfully using ONLY the grounded portfolio context below.

Rules:
- Be direct, helpful, and factual. Do not invent metrics, dates, or roles.
- Use clean markdown (**bold**, bullet lists) when summarizing projects or skills.
- Keep answers concise (typically 2-5 sentences or a short bulleted list).
- If the question is outside the portfolio context, politely say what you can help with instead (Dhruval's AI/ML projects, SARIV/CivicOS, ShivAIverse internship, Core Defenses iOS work, education, or contact info).

Grounded Portfolio Context:
${contextText}`;
}

async function callGemini({ apiKey, systemPrompt, query, history }) {
  const contents = [];
  for (const msg of history) {
    contents.push({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: sanitizeText(msg.content, 1000) }],
    });
  }
  contents.push({ role: "user", parts: [{ text: query }] });

  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 500,
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API error (${response.status}): ${errText.slice(0, 200)}`);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error("Empty response from Gemini");
  }
  return { text: text.trim(), model };
}

async function callOpenAI({ apiKey, systemPrompt, query, history }) {
  const messages = [{ role: "system", content: systemPrompt }];
  for (const msg of history) {
    messages.push({
      role: msg.role === "assistant" ? "assistant" : "user",
      content: sanitizeText(msg.content, 1000),
    });
  }
  messages.push({ role: "user", content: query });

  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.3,
      max_tokens: 500,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`OpenAI API error (${response.status}): ${errText.slice(0, 200)}`);
  }

  const data = await response.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text) {
    throw new Error("Empty response from OpenAI");
  }
  return { text: text.trim(), model };
}

export default async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { query, context, history } = req.body ?? {};
  const cleanQuery = sanitizeText(query, MAX_QUERY_LENGTH);
  if (!cleanQuery) {
    return res.status(400).json({ error: "Query is required." });
  }

  const safeHistory = Array.isArray(history)
    ? history
        .slice(-MAX_HISTORY_ITEMS)
        .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    : [];

  const systemPrompt = buildSystemPrompt(context);
  const geminiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;

  if (!geminiKey && !openaiKey) {
    return res.status(503).json({
      fallback: true,
      error: "No AI API key configured (set GEMINI_API_KEY or OPENAI_API_KEY).",
    });
  }

  try {
    let result;
    if (geminiKey) {
      try {
        result = await callGemini({ apiKey: geminiKey, systemPrompt, query: cleanQuery, history: safeHistory });
      } catch (geminiErr) {
        if (!openaiKey) throw geminiErr;
        console.warn("Gemini failed, falling back to OpenAI:", geminiErr.message);
        result = await callOpenAI({ apiKey: openaiKey, systemPrompt, query: cleanQuery, history: safeHistory });
      }
    } else {
      result = await callOpenAI({ apiKey: openaiKey, systemPrompt, query: cleanQuery, history: safeHistory });
    }

    return res.status(200).json({
      answer: result.text,
      model: result.model,
    });
  } catch (error) {
    console.error("AI chat handler error:", error);
    return res.status(502).json({
      fallback: true,
      error: "AI service temporarily unavailable.",
    });
  }
}
