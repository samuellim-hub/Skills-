import AsyncStorage from "@react-native-async-storage/async-storage";
import type { ChatMessage } from "@app/shared-types";
import { randomUUID as uuid } from "expo-crypto";
import { useCallback, useEffect, useRef, useState } from "react";
import { fetchMessages, sendMessageStream } from "../lib/api";

const ACTIVE_CONVERSATION_KEY = "companion.activeConversationId";

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [sending, setSending] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const conversationIdRef = useRef<string | undefined>(undefined);

  useEffect(() => {
    (async () => {
      const storedId = await AsyncStorage.getItem(ACTIVE_CONVERSATION_KEY);
      if (storedId) {
        conversationIdRef.current = storedId;
        try {
          setMessages(await fetchMessages(storedId));
        } catch {
          // Conversation may no longer exist/belong to this user; start fresh.
          await AsyncStorage.removeItem(ACTIVE_CONVERSATION_KEY);
        }
      }
      setLoadingHistory(false);
    })();
  }, []);

  const send = useCallback(async (text: string) => {
    const userMessage: ChatMessage = {
      id: uuid(),
      role: "user",
      content: text,
      createdAt: new Date().toISOString(),
    };
    const assistantId = uuid();

    setMessages((prev) => [
      ...prev,
      userMessage,
      { id: assistantId, role: "assistant", content: "", createdAt: new Date().toISOString() },
    ]);
    setSending(true);

    try {
      for await (const event of sendMessageStream({
        conversationId: conversationIdRef.current,
        message: text,
      })) {
        if (event.type === "conversation") {
          conversationIdRef.current = event.conversationId;
          await AsyncStorage.setItem(ACTIVE_CONVERSATION_KEY, event.conversationId);
        } else if (event.type === "token") {
          setMessages((prev) =>
            prev.map((m) => (m.id === assistantId ? { ...m, content: m.content + event.text } : m))
          );
        } else if (event.type === "error") {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, content: `${m.content}\n\n[error: ${event.message}]` } : m
            )
          );
        }
      }
    } finally {
      setSending(false);
    }
  }, []);

  return { messages, sending, loadingHistory, send };
}
