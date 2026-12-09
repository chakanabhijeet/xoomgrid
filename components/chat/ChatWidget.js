"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site, contactData } from "@/lib/data";

const STORAGE_KEY = "xoomgrid-chat-v1";
const MAX_INPUT = 500;

const WELCOME =
  "Hi! 👋 I'm the XoomGrid assistant. I can tell you about our services, how we work, the technologies we use, or help you get started on a project. What would you like to know?";

const SUGGESTIONS = [
  "What services do you offer?",
  "How does an IoT project work?",
  "How do I get a quote?",
  "Which technologies do you use?",
];

/* ---------- Tiny safe renderer: **bold**, - bullets, [links](url) ---------- */
function safeHref(href) {
  return (
    href.startsWith("/") ||
    /^https:\/\/wa\.me\//.test(href) ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  );
}

function Inline({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((p, i) => {
        if (!p) return null;
        const b = p.match(/^\*\*([^*]+)\*\*$/);
        if (b) return <strong key={i}>{b[1]}</strong>;
        const l = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (l && safeHref(l[2])) {
          const cls = "font-semibold underline underline-offset-2 text-[var(--brand)]";
          return l[2].startsWith("/") ? (
            <Link key={i} href={l[2]} className={cls}>
              {l[1]}
            </Link>
          ) : (
            <a key={i} href={l[2]} target="_blank" rel="noopener noreferrer" className={cls}>
              {l[1]}
            </a>
          );
        }
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}

function Rich({ text }) {
  const blocks = [];
  let items = [];
  const flush = () => {
    if (items.length) {
      blocks.push({ type: "ul", items });
      items = [];
    }
  };
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (/^[-*•]\s+/.test(line)) items.push(line.replace(/^[-*•]\s+/, ""));
    else if (!line) flush();
    else {
      flush();
      blocks.push({ type: "p", text: line });
    }
  }
  flush();

  return (
    <div className="space-y-2">
      {blocks.map((b, i) =>
        b.type === "ul" ? (
          <ul key={i} className="space-y-1 pl-4 list-disc marker:text-[var(--brand)]">
            {b.items.map((it, j) => (
              <li key={j}>
                <Inline text={it} />
              </li>
            ))}
          </ul>
        ) : (
          <p key={i}>
            <Inline text={b.text} />
          </p>
        )
      )}
    </div>
  );
}

function WavingRobotIcon({ className = "w-10 h-10" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g className="robot-bob">
        {/* Antenna */}
        <line
          x1="32"
          y1="9"
          x2="32"
          y2="15"
          stroke="#fecaca"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="32" cy="7.5" r="3" fill="#fde68a" />

        {/* Ears */}
        <rect x="12" y="24" width="4" height="10" rx="2" fill="#fecaca" />
        <rect x="48" y="24" width="4" height="10" rx="2" fill="#fecaca" />

        {/* Head */}
        <rect x="16" y="15" width="32" height="23" rx="9" fill="#ffffff" />

        {/* Visor */}
        <rect x="20" y="19" width="24" height="14" rx="5" fill="#0f172a" />

        {/* Eyes */}
        <g className="robot-eyes">
          <circle cx="27" cy="24.5" r="2.3" fill="#f87171" />
          <circle cx="37" cy="24.5" r="2.3" fill="#f87171" />
        </g>

        {/* Friendly smile */}
        <path
          d="M27.5 29 Q32 32.2 36.5 29"
          stroke="#f87171"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Torso */}
        <rect x="21" y="40" width="22" height="15" rx="6" fill="#ffffff" />
        <rect x="27.5" y="45" width="9" height="4.5" rx="2.25" fill="#dc2626" />

        {/* Left resting arm */}
        <path
          d="M21 43 C15.5 44.5 14.5 49.5 16.5 52.5"
          stroke="#ffffff"
          strokeWidth="4.2"
          strokeLinecap="round"
        />

        {/* Right waving arm + hand */}
        <g className="robot-wave">
          <path
            d="M43 43 C49.5 41 53.5 34.5 53.5 27.5"
            stroke="#ffffff"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <circle cx="53.5" cy="25.5" r="4" fill="#fde68a" />
          <path
            d="M57.5 19.5 Q60 22.5 59 26"
            stroke="#fde68a"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.9"
          />
        </g>
      </g>
    </svg>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]); // real conversation only
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hydrated, setHydrated] = useState(false);

  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const abortRef = useRef(null);

  /* Load saved chat */
  useEffect(() => {
    const id = setTimeout(() => {
      try {
        const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "[]");
        if (Array.isArray(saved)) setMessages(saved.slice(-30));
      } catch {}
      setHydrated(true);
    }, 0);
    return () => clearTimeout(id);
  }, []);

  /* Save chat */
  useEffect(() => {
    if (!hydrated || loading) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {}
  }, [messages, loading, hydrated]);

  /* Auto-scroll */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, open, error]);

  /* Focus input on open, close on Escape */
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 150);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const send = useCallback(
    async (text) => {
      const content = text.trim().slice(0, MAX_INPUT);
      if (!content || loading) return;

      setError("");
      const history = [...messages, { role: "user", content }];
      setMessages([...history, { role: "assistant", content: "" }]);
      setInput("");
      setLoading(true);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history.slice(-12) }),
          signal: controller.signal,
        });

        if (!res.ok || !res.body) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || "Something went wrong. Please try again.");
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let acc = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          acc += decoder.decode(value, { stream: true });
          const shown = acc.replace("[[ERROR]]", "");
          setMessages((prev) => {
            const copy = [...prev];
            copy[copy.length - 1] = { role: "assistant", content: shown };
            return copy;
          });
        }

        if (acc.includes("[[ERROR]]")) {
          setError("The reply was interrupted. Please try again.");
        }
        if (!acc.replace("[[ERROR]]", "").trim()) {
          throw new Error("No reply received. Please try again.");
        }
      } catch (e) {
        if (e.name === "AbortError") return;
        // remove the empty assistant bubble
        setMessages((prev) =>
          prev[prev.length - 1]?.content === "" ? prev.slice(0, -1) : prev
        );
        setError(e.message || "Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [messages, loading]
  );

  function clearChat() {
    abortRef.current?.abort();
    setMessages([]);
    setError("");
    setLoading(false);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {}
  }

  const lastIsEmptyBot =
    loading && messages[messages.length - 1]?.role === "assistant" &&
    messages[messages.length - 1]?.content === "";

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
        className="fixed bottom-4 right-4 z-[60] h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-gradient-to-br from-slate-900 via-red-700 to-[var(--brand)] text-white text-2xl shadow-xl shadow-red-600/25 flex items-center justify-center transition hover:scale-105 hover:brightness-110"
      >
        {open ? "✕" : <WavingRobotIcon className="w-10 h-10 sm:w-11 sm:h-11 relative z-10" />}
        {!open && (
          <span className="pointer-events-none absolute inset-0 rounded-full bg-[var(--brand)] opacity-25 animate-ping" />
        )}
      </button>

      {/* Panel */}
      {open && (
        <div
          role="dialog"
          aria-label="XoomGrid assistant"
          className="chat-pop fixed z-[60] bottom-20 sm:bottom-22 right-3 left-3 sm:left-auto sm:right-4 sm:w-[400px] h-[min(76dvh,600px)] flex flex-col rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3 bg-gradient-to-r from-slate-900 via-slate-900 to-red-800 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-white/10 ring-1 ring-white/15 flex items-center justify-center">
                <WavingRobotIcon className="w-8 h-8" />
              </div>
              <div>
                <p className="text-sm font-bold leading-tight">XoomGrid Assistant</p>
                <p className="text-[11px] text-slate-300 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  AI assistant · replies instantly
                </p>
              </div>
            </div>
            <button
              onClick={clearChat}
              title="Clear chat"
              className="text-xs px-2 py-1 rounded-md bg-white/15 hover:bg-white/25 transition"
            >
              Clear
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-slate-50 text-sm">
            <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-white border border-slate-200 px-3.5 py-2.5 text-slate-700 leading-relaxed">
              {WELCOME}
            </div>

            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="px-3 py-1.5 rounded-full border border-red-200 bg-white text-xs text-[var(--brand)] font-medium transition hover:bg-[var(--brand)] hover:text-white"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m, i) =>
              m.role === "user" ? (
                <div key={i} className="flex justify-end">
                  <div className="max-w-[88%] rounded-2xl rounded-tr-sm bg-[var(--brand)] text-white px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap break-words">
                    {m.content}
                  </div>
                </div>
              ) : (
                m.content && (
                  <div key={i} className="flex">
                    <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-white border border-slate-200 px-3.5 py-2.5 text-slate-700 leading-relaxed break-words">
                      <Rich text={m.content} />
                    </div>
                  </div>
                )
              )
            )}

            {lastIsEmptyBot && (
              <div className="flex">
                <div className="rounded-2xl rounded-tl-sm bg-white border border-slate-200 px-4 py-3 flex gap-1.5">
                  <span className="chat-dot" />
                  <span className="chat-dot" style={{ animationDelay: "0.15s" }} />
                  <span className="chat-dot" style={{ animationDelay: "0.3s" }} />
                </div>
              </div>
            )}

            {error && (
              <div className="rounded-lg bg-rose-50 border border-rose-200 px-3 py-2 text-xs text-rose-700">
                {error}{" "}
                <Link href="/contact" className="font-semibold underline">
                  Contact us
                </Link>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Talk to a human */}
          <div className="px-4 py-2 border-t border-slate-200 bg-white flex items-center gap-2 text-[11px] text-slate-500 overflow-x-auto whitespace-nowrap">
            <span>Prefer a person?</span>
            <Link href="/contact" className="font-semibold text-[var(--brand)] hover:underline">
              Contact form
            </Link>
            <span>·</span>
            <a
              href={`https://wa.me/${contactData.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-600 hover:underline"
            >
              WhatsApp
            </a>
            <span>·</span>
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="font-semibold text-[var(--brand)] hover:underline"
            >
              Call
            </a>
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="p-3 border-t border-slate-200 bg-white flex items-center gap-2"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value.slice(0, MAX_INPUT))}
              placeholder="Type your question..."
              disabled={loading}
              className="flex-1 min-w-0 px-4 py-2.5 rounded-full border border-slate-300 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand)] disabled:bg-slate-50"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="h-10 w-10 shrink-0 rounded-full bg-[var(--brand)] text-white flex items-center justify-center transition hover:bg-[var(--brand-dark)] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              ➤
            </button>
          </form>
        </div>
      )}
    </>
  );
}