"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, User, Mail } from "lucide-react";
import { cn } from "@/utils/cn";
import { EMAIL } from "@/content/site";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const suggestions = [
  "Who is Yusuf?",
  "What has Yusuf built?",
  "What is Digital Wave CRM?",
  "What is he learning right now?",
  "Where is he based?",
  "Get in touch",
];

export function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Ask me anything about Yusuf’s work, projects, or engineering philosophy. I answer based on the portfolio content.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [available, setAvailable] = useState(true);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const send = useCallback(
    async (text: string) => {
      if (!available || !text.trim() || loading) return;

      const userMsg: Message = { role: "user", content: text.trim() };
      const assistantMsg: Message = { role: "assistant", content: "" };
      const requestMessages = [...messages, userMsg];

      setMessages((prev) => [...prev, userMsg, assistantMsg]);
      setInput("");
      setLoading(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: requestMessages.map((m) => ({
              role: m.role,
              content: m.content,
            })),
          }),
        });

        const contentType = res.headers.get("content-type") || "";

        if (!res.ok || contentType.includes("application/json")) {
          setMessages((prev) => prev.slice(0, -1));
          setAvailable(false);
          return;
        }

        const reader = res.body?.getReader();
        if (!reader) {
          setAvailable(false);
          return;
        }

        const decoder = new TextDecoder();
        let done = false;
        let fullText = "";

        while (!done) {
          const { value, done: d } = await reader.read();
          done = d;
          const text = decoder.decode(value, { stream: true });
          fullText += text;

          setMessages((prev) => {
            const updated = [...prev];
            updated[updated.length - 1] = {
              role: "assistant",
              content: fullText,
            };
            return updated;
          });
        }
      } catch {
        setMessages((prev) => prev.slice(0, -1));
        setAvailable(false);
      } finally {
        setLoading(false);
      }
    },
    [messages, loading, available],
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      send(input);
    },
    [input, send],
  );

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={cn(
          "fixed right-4 bottom-4 z-40 flex h-10 w-10 items-center justify-center rounded-full sm:right-6 sm:bottom-6 sm:h-12 sm:w-12",
          "bg-text text-surface dark:bg-surface dark:text-text",
          "transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          "hover:bg-accent hover:text-text dark:hover:bg-accent dark:hover:text-text",
          "shadow-lg",
          open && "hidden",
        )}
        aria-label="Open AI assistant"
      >
        <MessageSquare className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="dark:border-border-dark fixed inset-x-4 bottom-4 z-40 flex h-[min(440px,calc(100dvh-72px))] flex-col overflow-hidden rounded-xl border shadow-xl sm:inset-x-auto sm:right-6 sm:bottom-6 sm:h-[560px] sm:w-[380px]"
            role="dialog"
            aria-modal="true"
            aria-label="AI portfolio assistant"
          >
            <div className="bg-primary dark:bg-primary-dark dark:border-border-dark flex items-center justify-between border-b px-4 py-3">
              <div className="flex items-center gap-2">
                <Bot className="text-accent h-4 w-4" />
                <span className="text-small text-text dark:text-surface font-medium">
                  Ask Yusuf&apos;s Portfolio
                </span>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close AI assistant"
                className="text-text-muted hover:text-text dark:hover:text-surface transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-primary dark:bg-primary-dark flex-1 overflow-y-auto px-4 py-4">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={cn(
                    "mb-4 flex gap-3",
                    msg.role === "user" ? "justify-end" : "justify-start",
                  )}
                >
                  {msg.role === "assistant" && (
                    <Bot className="text-accent mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <div
                    className={cn(
                      "max-w-[85%] rounded-xl px-4 py-2.5",
                      msg.role === "user"
                        ? "bg-accent/10 text-text dark:text-surface"
                        : "bg-surface-elevated dark:bg-surface-elevated-dark text-text-muted dark:text-surface/80",
                    )}
                  >
                    <p className="text-small leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                  </div>
                  {msg.role === "user" && (
                    <User className="text-text-muted mt-0.5 h-4 w-4 shrink-0" />
                  )}
                </div>
              ))}

              {!available && (
                <div
                  role="status"
                  className="border-accent/20 bg-surface-elevated dark:bg-surface-elevated-dark mb-4 flex items-start gap-3 rounded-xl border p-4"
                >
                  <Bot className="text-accent mt-0.5 h-4 w-4 shrink-0" />
                  <div className="space-y-1">
                    <p className="text-small text-text dark:text-surface font-medium">
                      The assistant is offline right now.
                    </p>
                    <p className="text-small text-text-muted dark:text-surface/60 leading-relaxed">
                      This deployment is not wired up to answer questions live. Email me directly
                      and I&apos;ll respond.
                    </p>
                  </div>
                </div>
              )}

              {loading && (
                <div className="text-text-muted flex items-center gap-2 px-1">
                  <span className="bg-accent/60 h-1.5 w-1.5 animate-bounce rounded-full" />
                  <span
                    className="bg-accent/40 h-1.5 w-1.5 animate-bounce rounded-full"
                    style={{ animationDelay: "0.1s" }}
                  />
                  <span
                    className="bg-accent/20 h-1.5 w-1.5 animate-bounce rounded-full"
                    style={{ animationDelay: "0.2s" }}
                  />
                </div>
              )}

              {available && messages.length === 1 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="text-caption text-text-muted dark:text-surface/60 hover:text-text dark:hover:text-surface bg-surface-elevated dark:bg-surface-elevated-dark rounded-lg px-3 py-1.5 transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              <div ref={endRef} />
            </div>

            {available ? (
              <form
                onSubmit={handleSubmit}
                className="border-border/50 dark:border-border-dark/50 bg-primary dark:bg-primary-dark flex items-end gap-2 border-t p-3"
              >
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      send(input);
                    }
                  }}
                  placeholder="Ask about my work..."
                  rows={1}
                  className="text-small text-text dark:text-surface placeholder:text-text-muted/50 dark:placeholder:text-surface/50 dark:border-border-dark flex-1 resize-none rounded-lg border bg-transparent px-3 py-2 outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  className="bg-accent text-text flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-opacity hover:opacity-80 disabled:opacity-30"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <div className="border-border/50 dark:border-border-dark/50 bg-primary dark:bg-primary-dark border-t p-3">
                <a
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent("Portfolio question")}`}
                  className={cn(
                    "text-body flex h-11 w-full items-center justify-center gap-2 rounded-lg font-medium",
                    "bg-text text-surface dark:bg-surface dark:text-text",
                    "transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    "hover:bg-accent hover:text-text dark:hover:bg-accent dark:hover:text-text",
                  )}
                >
                  <Mail className="h-4 w-4" />
                  Email {EMAIL}
                </a>
                <p className="text-caption text-text-muted dark:text-surface/50 mt-2 text-center font-mono">
                  {EMAIL}
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
