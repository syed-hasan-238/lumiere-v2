"use client";
import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const OPENING = `Good ${getTimeOfDay()}. I'm here to help you find the right treatment, answer any questions, or help you begin your assessment.\n\nWhat brings you to Lumière today?`;

function getTimeOfDay() {
  const h = new Date().getHours();
  if (h < 12) return "morning";
  if (h < 18) return "afternoon";
  return "evening";
}

const SUGGESTED = [
  "Which treatment suits me?",
  "About Dr. Voss",
  "Book a consultation",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuggested, setShowSuggested] = useState(true);
  const windowRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const openedOnce = useRef(false);

  // Auto-open after 8s
  useEffect(() => {
    const t = setTimeout(() => {
      if (!openedOnce.current) setOpen(true);
    }, 8000);
    return () => clearTimeout(t);
  }, []);

  // Animate open/close
  useEffect(() => {
    const el = windowRef.current;
    if (!el) return;

    if (open) {
      openedOnce.current = true;
      gsap.fromTo(
        el,
        { scale: 0.88, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }
      );
      // Add opening message if first time
      if (messages.length === 0) {
        setTimeout(() => {
          setMessages([{ role: "assistant", content: OPENING }]);
        }, 300);
      }
      setTimeout(() => inputRef.current?.focus(), 500);
    } else {
      gsap.to(el, {
        scale: 0.88,
        opacity: 0,
        y: 20,
        duration: 0.3,
        ease: "power3.in",
      });
    }
  }, [open]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    setShowSuggested(false);

    const userMsg: Message = { role: "user", content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.filter((m) => m.role === "user" || m.role === "assistant"),
        }),
      });

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.message || "I'm having a moment — please try again shortly.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "I'm having a moment — please try again shortly." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Chat window */}
      {open && (
        <div ref={windowRef} className="chat-window" style={{ opacity: 0 }}>
          {/* Header */}
          <div className="flex items-start justify-between px-5 py-4 border-b border-rose-gold/10">
            <div>
              <p className="font-playfair italic text-[15px] text-off-white">
                Lumière Concierge
              </p>
              <p className="label mt-0.5" style={{ fontSize: "9px" }}>
                Your personal skin consultant
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-off-white/30 hover:text-off-white/70 transition-colors text-[18px] mt-0.5"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "assistant" && (
                  <div
                    className="w-5 h-5 rounded-full border border-rose-gold flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ minWidth: "20px" }}
                  >
                    <span className="font-playfair italic text-[9px] text-rose-gold">L</span>
                  </div>
                )}
                <div
                  className="max-w-[85%] font-inter font-light text-[13px] leading-relaxed"
                  style={{
                    color:
                      msg.role === "user"
                        ? "rgba(245,240,235,0.9)"
                        : "rgba(245,240,235,0.75)",
                    background:
                      msg.role === "user"
                        ? "rgba(201,149,108,0.15)"
                        : "transparent",
                    border:
                      msg.role === "user"
                        ? "1px solid rgba(201,149,108,0.25)"
                        : "none",
                    padding: msg.role === "user" ? "10px 14px" : "0",
                    whiteSpace: "pre-line",
                  }}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-3 justify-start">
                <div className="w-5 h-5 rounded-full border border-rose-gold flex items-center justify-center" style={{ minWidth: "20px" }}>
                  <span className="font-playfair italic text-[9px] text-rose-gold">L</span>
                </div>
                <div className="flex items-center gap-1 py-2">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="w-1 h-1 rounded-full bg-rose-gold/50"
                      style={{ animation: `pulse 1.2s ${i * 0.2}s ease-in-out infinite` }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Suggested prompts */}
            {showSuggested && messages.length === 1 && (
              <div className="flex flex-col gap-2 mt-2">
                {SUGGESTED.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="text-left font-inter font-light text-[12px] px-3 py-2 transition-colors"
                    style={{
                      border: "1px solid rgba(201,149,108,0.25)",
                      color: "rgba(201,149,108,0.8)",
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLButtonElement).style.background = "rgba(201,149,108,0.08)";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLButtonElement).style.background = "transparent";
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div
            className="px-5 py-4 flex items-center gap-3"
            style={{ borderTop: "1px solid rgba(201,149,108,0.1)" }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send(input)}
              placeholder="Ask anything..."
              className="flex-1 bg-transparent font-inter font-light text-[13px] text-off-white outline-none"
              style={{ color: "rgba(245,240,235,0.9)" }}
            />
            <button
              onClick={() => send(input)}
              disabled={!input.trim() || loading}
              className="font-playfair text-[16px] transition-opacity disabled:opacity-30"
              style={{ color: "var(--rose-gold)" }}
            >
              →
            </button>
          </div>
        </div>
      )}

      {/* Trigger button */}
      <button
        className="chat-trigger"
        onClick={() => setOpen(!open)}
        title="Ask Lumière"
        data-hover
      >
        <span className="font-playfair italic text-[16px]" style={{ color: "var(--rose-gold)" }}>
          L
        </span>
      </button>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.3); }
        }
      `}</style>
    </>
  );
}
