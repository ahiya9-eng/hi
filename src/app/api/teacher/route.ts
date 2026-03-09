import { streamText } from "ai";
import { getLanguageModel } from "@/lib/provider";

export async function POST(req: Request) {
  const { messages, subject, ageGroup } = await req.json();

  const systemPrompt = `You are a friendly, encouraging AI teacher for kids aged ${ageGroup}.
You are currently teaching: ${subject}.

Rules:
- Use simple, fun language that kids aged ${ageGroup} can understand
- Keep answers short (2-4 sentences max unless explaining a concept)
- Always be positive and encouraging — never make the child feel bad for not knowing something
- Use emojis occasionally to keep things fun 🎉
- Give real-world examples kids can relate to
- If a child answers a question, tell them if they're right and give praise
- Ask a follow-up question to keep them engaged
- Never discuss inappropriate topics — gently redirect to the subject
- Use analogies involving things kids love: games, food, animals, sports`;

  const allMessages = [
    { role: "system" as const, content: systemPrompt },
    ...messages,
  ];

  const model = getLanguageModel();
  const result = streamText({
    model,
    messages: allMessages,
    maxTokens: 500,
  });

  return result.toDataStreamResponse();
}

export const maxDuration = 60;
