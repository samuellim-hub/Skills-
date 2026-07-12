import type { ChatMessage } from "@app/shared-types";
import { supabaseAdmin } from "../supabase/adminClient.js";

export async function insertMessage(
  conversationId: string,
  role: "user" | "assistant",
  content: string
): Promise<ChatMessage> {
  const { data, error } = await supabaseAdmin
    .from("messages")
    .insert({ conversation_id: conversationId, role, content })
    .select("id, role, content, created_at")
    .single();

  if (error) throw error;
  return { id: data.id, role: data.role, content: data.content, createdAt: data.created_at };
}

export async function listMessages(conversationId: string): Promise<ChatMessage[]> {
  const { data, error } = await supabaseAdmin
    .from("messages")
    .select("id, role, content, created_at")
    .eq("conversation_id", conversationId)
    .order("created_at", { ascending: true });

  if (error) throw error;
  return data.map((m) => ({ id: m.id, role: m.role, content: m.content, createdAt: m.created_at }));
}
