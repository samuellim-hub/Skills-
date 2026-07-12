import { ChatRequestSchema, type ChatStreamEvent } from "@app/shared-types";
import { Hono } from "hono";
import { streamSSE, type SSEStreamingApi } from "hono/streaming";
import { runTurn } from "../agent/runTurn.js";
import { getConversation, getOrCreateConversation, setAgentSessionId } from "../db/conversations.js";
import { insertMessage, listMessages } from "../db/messages.js";
import { requireAuth } from "../middleware/requireAuth.js";
import type { AppEnv } from "../types.js";

export const chatRoute = new Hono<AppEnv>();

chatRoute.use("/api/*", requireAuth);

chatRoute.get("/api/conversations/:id/messages", async (c) => {
  const userId = c.get("userId");
  const conversationId = c.req.param("id");

  // Ensures the conversation belongs to this user before returning history.
  await getConversation(conversationId, userId);
  const messages = await listMessages(conversationId);
  return c.json({ messages });
});

function send(stream: SSEStreamingApi, event: ChatStreamEvent) {
  return stream.writeSSE({ data: JSON.stringify(event) });
}

chatRoute.post("/api/chat", async (c) => {
  const userId = c.get("userId");
  const body = ChatRequestSchema.parse(await c.req.json());

  const conversation = body.conversationId
    ? await getConversation(body.conversationId, userId)
    : await getOrCreateConversation(userId);

  await insertMessage(conversation.id, "user", body.message);

  return streamSSE(c, async (stream) => {
    await send(stream, { type: "conversation", conversationId: conversation.id });

    let assistantText = "";
    try {
      for await (const event of runTurn({
        message: body.message,
        resumeSessionId: conversation.agentSessionId,
        onSessionId: (sessionId) => {
          if (!conversation.agentSessionId) {
            void setAgentSessionId(conversation.id, sessionId);
          }
        },
      })) {
        if (event.type === "token") {
          assistantText += event.text;
          await send(stream, { type: "token", text: event.text });
        } else {
          await send(stream, { type: "error", message: event.message });
        }
      }
    } catch (err) {
      await send(stream, {
        type: "error",
        message: err instanceof Error ? err.message : "Unknown agent error",
      });
    }

    const saved = await insertMessage(conversation.id, "assistant", assistantText);
    await send(stream, { type: "done", assistantMessageId: saved.id });
  });
});
