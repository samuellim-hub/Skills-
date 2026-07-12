import { query } from "@anthropic-ai/claude-agent-sdk";
import { env } from "../env.js";
import { pgSessionStore } from "../db/agentSessionStore.js";
import { COMPANION_PERSONA } from "./persona.js";

export type RunTurnParams = {
  message: string;
  resumeSessionId: string | null;
  onSessionId: (sessionId: string) => void;
};

export type RunTurnEvent = { type: "token"; text: string } | { type: "error"; message: string };

export async function* runTurn({
  message,
  resumeSessionId,
  onSessionId,
}: RunTurnParams): AsyncGenerator<RunTurnEvent> {
  let capturedSessionId = false;

  for await (const sdkMessage of query({
    prompt: message,
    options: {
      model: env.AGENT_MODEL,
      systemPrompt: COMPANION_PERSONA,
      tools: [],
      sessionStore: pgSessionStore,
      includePartialMessages: true,
      ...(resumeSessionId ? { resume: resumeSessionId } : {}),
    },
  })) {
    if (!capturedSessionId && sdkMessage.session_id) {
      capturedSessionId = true;
      onSessionId(sdkMessage.session_id);
    }

    if (sdkMessage.type === "stream_event") {
      const event = sdkMessage.event;
      if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
        yield { type: "token", text: event.delta.text };
      }
    }

    if (sdkMessage.type === "result" && sdkMessage.subtype !== "success") {
      yield { type: "error", message: `Agent turn failed: ${sdkMessage.subtype}` };
    }
  }
}
