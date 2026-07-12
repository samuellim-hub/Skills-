import type { SessionKey, SessionStore, SessionStoreEntry } from "@anthropic-ai/claude-agent-sdk";
import { supabaseAdmin } from "../supabase/adminClient.js";

const TABLE = "agent_session_store";

function entryUuid(entry: SessionStoreEntry): string | null {
  const value = (entry as { uuid?: unknown }).uuid;
  return typeof value === "string" ? value : null;
}

// Mirrors the Claude Agent SDK's local-disk transcripts into Postgres via
// the SDK's SessionStore contract, so a conversation's agent memory
// survives backend restarts/redeploys and isn't tied to one container's
// local filesystem. See docs: https://code.claude.com/docs/en/agent-sdk/session-storage
export const pgSessionStore: SessionStore = {
  async append(key: SessionKey, entries: SessionStoreEntry[]): Promise<void> {
    if (entries.length === 0) return;

    const rows = entries.map((entry) => ({
      project_key: key.projectKey,
      session_id: key.sessionId,
      subpath: key.subpath ?? null,
      entry_uuid: entryUuid(entry),
      entry,
    }));

    // Retried batches can re-deliver entries already written; the partial
    // unique index on (project_key, session_id, subpath, entry_uuid) makes
    // this an idempotent no-op for rows that already landed.
    const { error } = await supabaseAdmin
      .from(TABLE)
      .upsert(rows, {
        onConflict: "project_key,session_id,subpath,entry_uuid",
        ignoreDuplicates: true,
      });

    if (error) throw error;
  },

  async load(key: SessionKey): Promise<SessionStoreEntry[] | null> {
    let query = supabaseAdmin
      .from(TABLE)
      .select("entry")
      .eq("project_key", key.projectKey)
      .eq("session_id", key.sessionId);
    query = key.subpath === undefined ? query.is("subpath", null) : query.eq("subpath", key.subpath);

    const { data, error } = await query.order("id", { ascending: true });
    if (error) throw error;
    if (!data || data.length === 0) return null;

    return data.map((row: { entry: SessionStoreEntry }) => row.entry);
  },

  async listSessions(projectKey: string) {
    const { data, error } = await supabaseAdmin
      .from(TABLE)
      .select("session_id, created_at")
      .eq("project_key", projectKey)
      .is("subpath", null);

    if (error) throw error;

    const latestBySession = new Map<string, number>();
    for (const row of data ?? []) {
      const mtime = new Date(row.created_at).getTime();
      const current = latestBySession.get(row.session_id);
      if (current === undefined || mtime > current) {
        latestBySession.set(row.session_id, mtime);
      }
    }

    return Array.from(latestBySession, ([sessionId, mtime]) => ({ sessionId, mtime }));
  },

  async delete(key: SessionKey): Promise<void> {
    const query = supabaseAdmin
      .from(TABLE)
      .delete()
      .eq("project_key", key.projectKey)
      .eq("session_id", key.sessionId);

    // Deleting the main key (no subpath) cascades to all subkeys for the session.
    const { error } = await (key.subpath === undefined ? query : query.eq("subpath", key.subpath));
    if (error) throw error;
  },

  async listSubkeys(key: { projectKey: string; sessionId: string }): Promise<string[]> {
    const { data, error } = await supabaseAdmin
      .from(TABLE)
      .select("subpath")
      .eq("project_key", key.projectKey)
      .eq("session_id", key.sessionId)
      .not("subpath", "is", null);

    if (error) throw error;

    return Array.from(new Set((data ?? []).map((row: { subpath: string }) => row.subpath)));
  },
};
