import { fetch } from "expo/fetch";
import { type ChatMessage, type ChatStreamEvent, parseSSEChunk } from "@app/shared-types";
import { supabase } from "./supabase";

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:8787";

async function authHeaders(): Promise<Record<string, string>> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) throw new Error("Not signed in");
  return { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
}

export async function fetchMessages(conversationId: string): Promise<ChatMessage[]> {
  const res = await fetch(`${API_URL}/api/conversations/${conversationId}/messages`, {
    headers: await authHeaders(),
  });
  if (!res.ok) throw new Error(`Failed to load messages: ${res.status}`);
  const body = (await res.json()) as { messages: ChatMessage[] };
  return body.messages;
}

export async function* sendMessageStream(params: {
  conversationId?: string;
  message: string;
}): AsyncGenerator<ChatStreamEvent> {
  const res = await fetch(`${API_URL}/api/chat`, {
    method: "POST",
    headers: await authHeaders(),
    body: JSON.stringify(params),
  });

  if (!res.ok || !res.body) {
    throw new Error(`Chat request failed: ${res.status}`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  // Manual read loop (not `for await`) — more reliable across web/iOS/Android
  // than async-iterating the reader given known expo/fetch streaming quirks.
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const { events, rest } = parseSSEChunk(buffer);
    buffer = rest;
    for (const event of events) yield event;
  }
}
