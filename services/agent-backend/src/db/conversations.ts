import { supabaseAdmin } from "../supabase/adminClient.js";

export type Conversation = {
  id: string;
  userId: string;
  agentSessionId: string | null;
};

export async function getOrCreateConversation(userId: string): Promise<Conversation> {
  const { data: existing, error: selectError } = await supabaseAdmin
    .from("conversations")
    .select("id, user_id, agent_session_id")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (selectError) throw selectError;
  if (existing) {
    return { id: existing.id, userId: existing.user_id, agentSessionId: existing.agent_session_id };
  }

  const { data: created, error: insertError } = await supabaseAdmin
    .from("conversations")
    .insert({ user_id: userId })
    .select("id, user_id, agent_session_id")
    .single();

  if (insertError) throw insertError;
  return { id: created.id, userId: created.user_id, agentSessionId: created.agent_session_id };
}

export async function getConversation(id: string, userId: string): Promise<Conversation> {
  const { data, error } = await supabaseAdmin
    .from("conversations")
    .select("id, user_id, agent_session_id")
    .eq("id", id)
    .eq("user_id", userId)
    .single();

  if (error) throw error;
  return { id: data.id, userId: data.user_id, agentSessionId: data.agent_session_id };
}

export async function setAgentSessionId(conversationId: string, agentSessionId: string) {
  const { error } = await supabaseAdmin
    .from("conversations")
    .update({ agent_session_id: agentSessionId, updated_at: new Date().toISOString() })
    .eq("id", conversationId);

  if (error) throw error;
}
