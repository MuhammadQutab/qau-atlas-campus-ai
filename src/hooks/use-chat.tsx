import { useNavigate } from "@tanstack/react-router";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  CHAT_URL,
  ERROR_TEXT,
  GREETING,
  MESSAGES_KEY,
  REQUEST_TIMEOUT_MS,
  SESSION_KEY,
} from "@/lib/chat-config";

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  isError: boolean;
};

type ChatContextValue = {
  messages: ChatMessage[];
  isSending: boolean;
  /** Sends a question. Returns false when it was empty or a reply is still pending. */
  send: (text: string) => boolean;
  /** Resends the last question after a failed reply. */
  retry: () => void;
  /** Starts a fresh conversation with a new session. */
  newChat: () => void;
};

const greetingMessage: ChatMessage = {
  id: "greeting",
  role: "assistant",
  content: GREETING,
  isError: false,
};

const ChatContext = createContext<ChatContextValue | null>(null);

function newId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

function getSessionId(): string {
  try {
    const existing = localStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const created = newId();
    localStorage.setItem(SESSION_KEY, created);
    return created;
  } catch {
    return newId();
  }
}

function readReply(data: unknown): string | null {
  const first: unknown = Array.isArray(data) ? data[0] : data;
  if (first && typeof first === "object") {
    const record = first as Record<string, unknown>;
    const output = record["output"] ?? record["text"];
    if (typeof output === "string" && output.trim()) return output;
  }
  return null;
}

function isStoredMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") return false;
  const m = value as Record<string, unknown>;
  return (
    typeof m["id"] === "string" &&
    (m["role"] === "user" || m["role"] === "assistant") &&
    typeof m["content"] === "string" &&
    typeof m["isError"] === "boolean"
  );
}

export function ChatProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<ChatMessage[]>([greetingMessage]);
  const [isSending, setIsSending] = useState(false);
  const [restored, setRestored] = useState(false);

  const messagesRef = useRef(messages);
  const sendingRef = useRef(false);
  const requestSeq = useRef(0);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  // Restore the conversation and make sure a session exists on first load.
  useEffect(() => {
    getSessionId();
    try {
      const raw = sessionStorage.getItem(MESSAGES_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0 && parsed.every(isStoredMessage)) {
          setMessages(parsed);
        }
      }
    } catch {
      // Ignore unreadable storage and start fresh.
    }
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    try {
      sessionStorage.setItem(MESSAGES_KEY, JSON.stringify(messages));
    } catch {
      // Storage may be unavailable; the chat still works for this visit.
    }
  }, [messages, restored]);

  const request = useCallback(async (text: string) => {
    const seq = ++requestSeq.current;
    sendingRef.current = true;
    setIsSending(true);

    const controller = new AbortController();
    abortRef.current = controller;
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    let reply: ChatMessage;
    try {
      const res = await fetch(CHAT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "sendMessage",
          sessionId: getSessionId(),
          chatInput: text,
        }),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`Assistant responded with ${res.status}`);
      const output = readReply(await res.json());
      if (!output) throw new Error("Assistant sent an empty reply");
      reply = { id: newId(), role: "assistant", content: output, isError: false };
    } catch {
      reply = { id: newId(), role: "assistant", content: ERROR_TEXT, isError: true };
    } finally {
      clearTimeout(timer);
    }

    // A "New chat" started while waiting: drop this reply.
    if (seq !== requestSeq.current) return;
    setMessages((prev) => [...prev, reply]);
    sendingRef.current = false;
    setIsSending(false);
  }, []);

  const send = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || sendingRef.current) return false;
      setMessages((prev) => [
        ...prev.filter((m) => !m.isError),
        { id: newId(), role: "user", content: trimmed, isError: false },
      ]);
      void request(trimmed);
      return true;
    },
    [request],
  );

  const retry = useCallback(() => {
    if (sendingRef.current) return;
    const lastUser = [...messagesRef.current].reverse().find((m) => m.role === "user");
    if (!lastUser) return;
    setMessages((prev) => prev.filter((m) => !m.isError));
    void request(lastUser.content);
  }, [request]);

  const newChat = useCallback(() => {
    requestSeq.current += 1;
    abortRef.current?.abort();
    sendingRef.current = false;
    setIsSending(false);
    try {
      localStorage.setItem(SESSION_KEY, newId());
    } catch {
      // Without storage a new id is created on the next message.
    }
    setMessages([greetingMessage]);
  }, []);

  const value = useMemo(
    () => ({ messages, isSending, send, retry, newChat }),
    [messages, isSending, send, retry, newChat],
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

/** The one chat hook: Home chips, Tools "Try it" buttons and the Chat page all use it. */
export function useChat(): ChatContextValue {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChat must be used inside <ChatProvider>");
  return ctx;
}

/** Opens the chat page and sends the given question. */
export function useAskAtlas(): (question: string) => void {
  const { send } = useChat();
  const navigate = useNavigate();
  return useCallback(
    (question: string) => {
      send(question);
      void navigate({ to: "/chat" });
    },
    [send, navigate],
  );
}
