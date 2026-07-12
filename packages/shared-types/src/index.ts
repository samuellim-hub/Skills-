import { z } from "zod";

export const ChatRequestSchema = z.object({
  conversationId: z.string().uuid().optional(),
  message: z.string().min(1).max(4000),
});
export type ChatRequest = z.infer<typeof ChatRequestSchema>;

export const ChatMessageSchema = z.object({
  id: z.string().uuid(),
  role: z.enum(["user", "assistant"]),
  content: z.string(),
  createdAt: z.string(),
});
export type ChatMessage = z.infer<typeof ChatMessageSchema>;

// Server -> client SSE events for POST /api/chat.
export type ChatStreamEvent =
  | { type: "conversation"; conversationId: string }
  | { type: "token"; text: string }
  | { type: "done"; assistantMessageId: string }
  | { type: "error"; message: string };

export function encodeSSE(event: ChatStreamEvent): string {
  return `data: ${JSON.stringify(event)}\n\n`;
}

// Parses one accumulated SSE text buffer into complete events plus any
// leftover partial event, so callers can feed it chunks as they arrive.
export function parseSSEChunk(buffer: string): {
  events: ChatStreamEvent[];
  rest: string;
} {
  const parts = buffer.split("\n\n");
  const rest = parts.pop() ?? "";
  const events: ChatStreamEvent[] = [];

  for (const part of parts) {
    const line = part.split("\n").find((l) => l.startsWith("data: "));
    if (!line) continue;
    events.push(JSON.parse(line.slice("data: ".length)) as ChatStreamEvent);
  }

  return { events, rest };
}
