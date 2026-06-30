import { openAI } from "@/lib/openai";
import { buildSystemPrompt } from "@/lib/system-prompt";

const MAX_UNSUMMARIZED = 8;

export type ChatRequest = {
  question: string;
  language: "en" | "ur";
  farmerId?: string;
  crop?: string;
  summary?: string;
  conversationHistory?: { role: "user" | "assistant"; content: string }[];
};

export type ChatResponse = {
  answer: string;
  why: string;
  next: string;
};

export async function sendMessage(req: ChatRequest): Promise<ChatResponse> {
  const messages = buildMessages(req);

  const completion = await openAI.chat.completions.create({
    model: "gpt-4o-mini",
    messages,
    temperature: 0.3,
    max_tokens: 600,
  });

  const firstChoice = (completion as any).choices?.[0];
  const raw = firstChoice?.message?.content ?? "";
  return parseStructuredAnswer(raw, req.language);
}

export async function summarizeConversation(
  history: { role: "user" | "assistant"; content: string }[],
  language: "en" | "ur",
): Promise<string> {
  const transcript = history
    .map((m) => `${m.role === "user" ? "Farmer" : "AI"}: ${m.content}`)
    .join("\n");

  const prompt =
    language === "ur"
      ? `Neeche ek kisan aur AI agricultural advisor ke darmiyan baat-cheet hai. Isay 2-3 sentences mein Roman Urdu mein summarize karein. Sirf kya poocha gaya aur kya jawab diya us ka khulasa dein:\n\n${transcript}`
      : `Summarize the following farming conversation in 2-3 sentences. Capture what the farmer asked and what advice was given:\n\n${transcript}`;

  const completion = await openAI.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.2,
    max_tokens: 200,
  });

  return (completion as any).choices?.[0]?.message?.content ?? "";
}

function buildMessages(req: ChatRequest) {
  const messages: { role: "user" | "assistant" | "system"; content: string }[] =
    [
      {
        role: "system",
        content: buildSystemPrompt({ language: req.language }),
      },
    ];

  if (req.crop) {
    messages.push({
      role: "system",
      content: `The farmer is asking about their ${req.crop} crop. Tailor advice specifically for ${req.crop} farming in Pakistan.`,
    });
  }

  if (req.summary) {
    messages.push({
      role: "system",
      content: `Here is a summary of the earlier conversation so you have context:\n${req.summary}`,
    });
  }

  if (req.conversationHistory) {
    const recent = req.summary
      ? req.conversationHistory.slice(-MAX_UNSUMMARIZED)
      : req.conversationHistory;
    for (const msg of recent) {
      messages.push({ role: msg.role, content: msg.content });
    }
  }

  messages.push({ role: "user", content: req.question });
  return messages;
}

function parseStructuredAnswer(
  raw: string,
  language: "en" | "ur",
): ChatResponse {
  const answerLabel = language === "ur" ? "Jawab" : "Answer";
  const whyLabel = language === "ur" ? "Yeh kyun ahem hai" : "Why it matters";
  const nextLabel =
    language === "ur" ? "Ab aage kya karein" : "What to do next";

  const extractSection = (label: string): string => {
    const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(
      `${escaped}\\s*[:\\-]?\\s*([\\s\\S]*?)(?=${answerLabel}|${whyLabel}|${nextLabel}|$)`,
      "i",
    );
    const match = raw.match(regex);
    return match ? match[1].trim() : "";
  };

  let answer = extractSection(answerLabel);
  let why = extractSection(whyLabel);
  let next = extractSection(nextLabel);

  if (!answer && !why && !next) {
    const lines = raw.split("\n").filter(Boolean);
    const mid = Math.ceil(lines.length / 3);
    const third = Math.ceil(lines.length / 3);
    answer = lines.slice(0, mid).join("\n");
    why = lines.slice(mid, mid + third).join("\n");
    next = lines.slice(mid + third).join("\n");
  }

  return {
    answer:
      answer ||
      "I could not parse a clear answer. Please try rephrasing your question.",
    why: why || "This information helps you make better farming decisions.",
    next:
      next ||
      "Contact your local agriculture extension officer for personalized guidance.",
  };
}
