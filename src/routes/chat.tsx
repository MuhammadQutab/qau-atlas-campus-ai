import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, RotateCcw, SendHorizontal, SquarePen } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import ReactMarkdown from "react-markdown";

import { PatternBackdrop } from "@/components/site/PatternBackdrop";
import { useChat, type ChatMessage } from "@/hooks/use-chat";

export const Route = createFileRoute("/chat")({
  head: () => ({
    meta: [
      { title: "Chat with Atlas | QAU Atlas Campus AI" },
      {
        name: "description",
        content:
          "Chat with Atlas, the AI campus guide for Quaid-i-Azam University: hostels, fees, departments, directions and weather.",
      },
      { property: "og:title", content: "Chat with Atlas | QAU Atlas Campus AI" },
      {
        property: "og:description",
        content:
          "Chat with Atlas, the AI campus guide for Quaid-i-Azam University: hostels, fees, departments, directions and weather.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChatPage,
});

const suggestions = [
  "Hostel services",
  "Fee structure",
  "Departments",
  "How do I get to QAU?",
  "Weather in Islamabad",
];

function Avatar() {
  return (
    <span
      aria-hidden="true"
      className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary font-display text-sm font-semibold text-gold ring-1 ring-gold/40"
    >
      A
    </span>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard access was blocked; nothing to show.
    }
  };

  return (
    <button
      type="button"
      onClick={() => void copy()}
      aria-label={copied ? "Copied" : "Copy reply"}
      className="inline-flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
    >
      {copied ? <Check className="size-3.5 text-gold" /> : <Copy className="size-3.5" />}
    </button>
  );
}

function Bubble({
  message,
  canRetry,
  onRetry,
}: {
  message: ChatMessage;
  canRetry: boolean;
  onRetry: () => void;
}) {
  if (message.role === "user") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10, x: 12 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ duration: 0.3 }}
        className="flex justify-end"
      >
        <p className="max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-4 py-2.5 text-[0.95rem] leading-relaxed whitespace-pre-wrap text-primary-foreground shadow-sm sm:max-w-[75%]">
          {message.content}
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, x: -12 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.3 }}
      className="flex items-start gap-2.5"
    >
      <Avatar />
      <div className="min-w-0 max-w-[85%] sm:max-w-[78%]">
        <div
          className={`rounded-2xl rounded-tl-sm border bg-bubble px-4 py-2.5 text-[0.95rem] leading-relaxed text-bubble-foreground shadow-xs ${
            message.isError ? "border-destructive/40" : "border-border/70"
          }`}
        >
          <div className="chat-md">
            <ReactMarkdown
              components={{
                a: ({ href, children }) => (
                  <a href={href} target="_blank" rel="noreferrer">
                    {children}
                  </a>
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        </div>
        <div className="mt-1 flex items-center gap-1 pl-1">
          {message.isError ? (
            canRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="btn-line gap-1.5 px-3.5 py-1.5 text-xs"
              >
                <RotateCcw className="size-3.5" />
                Retry
              </button>
            )
          ) : (
            <CopyButton text={message.content} />
          )}
        </div>
      </div>
    </motion.div>
  );
}

function ChatPage() {
  const { messages, isSending, send, retry, newChat } = useChat();
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const hasUserMessage = messages.some((m) => m.role === "user");
  const lastMessage = messages.at(-1);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, isSending]);

  useEffect(() => {
    if (!isSending) inputRef.current?.focus();
  }, [isSending]);

  const submit = () => {
    if (send(draft)) setDraft("");
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submit();
    }
  };

  return (
    <div className="relative flex h-[calc(100dvh-4rem)] flex-col overflow-hidden md:py-6">
      <div className="hero-glow opacity-70" />
      <PatternBackdrop />

      <section
        aria-label="Chat with Atlas"
        className="glass relative mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col md:rounded-3xl"
      >
        <header className="flex items-center justify-between gap-3 border-b border-border/70 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Avatar />
            <div className="min-w-0">
              <h1 className="truncate text-lg leading-tight font-semibold">Atlas</h1>
              <p className="truncate text-xs text-muted-foreground">Your QAU campus guide</p>
            </div>
          </div>
          <button type="button" onClick={newChat} className="btn-line shrink-0 px-4 py-2 text-sm">
            <SquarePen className="size-4" />
            New chat
          </button>
        </header>

        <div
          ref={scrollRef}
          role="log"
          aria-live="polite"
          className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-6"
        >
          {messages.map((message) => (
            <Bubble
              key={message.id}
              message={message}
              canRetry={!isSending && message.id === lastMessage?.id}
              onRetry={retry}
            />
          ))}

          <AnimatePresence>
            {isSending && (
              <motion.div
                key="typing"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-start gap-2.5"
              >
                <Avatar />
                <div
                  role="status"
                  aria-label="Atlas is typing"
                  className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-border/70 bg-bubble px-4 py-3.5"
                >
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="border-t border-border/70 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6">
          {!hasUserMessage && (
            <div className="mb-3 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  disabled={isSending}
                  onClick={() => send(suggestion)}
                  className="chip shrink-0 px-4 py-2 text-sm"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(event) => {
              event.preventDefault();
              submit();
            }}
            className="flex items-end gap-2 rounded-2xl border border-input bg-card/80 p-2 transition-colors focus-within:border-gold"
          >
            <label htmlFor="chat-input" className="sr-only">
              Your question
            </label>
            <textarea
              id="chat-input"
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={onKeyDown}
              disabled={isSending}
              rows={1}
              placeholder={isSending ? "Atlas is replying…" : "Ask about QAU…"}
              className="field-sizing-content max-h-36 min-h-10 min-w-0 flex-1 resize-none bg-transparent px-3 py-2 text-[0.95rem] outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isSending || !draft.trim()}
              aria-label="Send message"
              className="btn-gold size-10 shrink-0"
            >
              <SendHorizontal className="size-4" />
            </button>
          </form>
          <p className="mt-2 hidden text-center text-xs text-muted-foreground sm:block">
            Enter to send, Shift+Enter for a new line
          </p>
        </div>
      </section>
    </div>
  );
}
