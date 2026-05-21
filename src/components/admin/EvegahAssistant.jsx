import { useEffect, useMemo, useRef, useState } from "react"
import {
  Bot,
  MessageSquare,
  Minus,
  RefreshCw,
  Send,
  Sparkles,
  X,
} from "lucide-react"

import { apiFetch } from "../../config/api"

/* ============================================================================
 * EvegahAssistant
 * --------------------------------------------------------------------------
 * Floating purple chat bubble (bottom-right) that opens a popover chat panel.
 * Talks to POST /api/assistant/chat which proxies Gemini behind the scenes.
 * Persists conversation in localStorage so it survives navigation.
 * ========================================================================== */

const STORAGE_KEY = "evegah.assistant.history.v1"
const STORAGE_OPEN = "evegah.assistant.open.v1"

const GREETING = {
  role: "assistant",
  text:
    "Hi 👋 I'm **Evegah Assistant**.\n" +
    "Ask me anything about the platform — riders, rentals, KYC, CO₂ savings, batteries…",
}

const SUGGESTIONS = [
  "How many riders do we have?",
  "Total CO₂ saved this month?",
  "Give me KYC documents of Ramesh",
  "Active rentals right now?",
]

/* Minimal renderer: supports **bold** and newlines. Avoids dangerouslySetInnerHTML. */
function MessageBody ({ text }) {
  const blocks = useMemo(() => String(text || "").split("\n"), [text])
  return (
    <>
      {blocks.map((line, idx) => (
        <span key={idx} className="block">
          {renderInline(line)}
        </span>
      ))}
    </>
  )
}
function renderInline (line) {
  const parts = []
  let last = 0
  const re = /\*\*([^*]+)\*\*/g
  let m
  while ((m = re.exec(line))) {
    if (m.index > last) parts.push(line.slice(last, m.index))
    parts.push(<strong key={`b-${m.index}`} className="font-semibold">{m[1]}</strong>)
    last = m.index + m[0].length
  }
  if (last < line.length) parts.push(line.slice(last))
  if (parts.length === 0) parts.push(line)
  return parts
}

export default function EvegahAssistant () {
  const [open, setOpen] = useState(() => {
    try { return localStorage.getItem(STORAGE_OPEN) === "1" } catch { return false }
  })
  const [messages, setMessages] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed) && parsed.length) return parsed
      }
    } catch { /* ignore */ }
    return [GREETING]
  })
  const [draft, setDraft] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  const scrollerRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30))) }
    catch { /* ignore */ }
  }, [messages])

  useEffect(() => {
    try { localStorage.setItem(STORAGE_OPEN, open ? "1" : "0") }
    catch { /* ignore */ }
    if (open) {
      requestAnimationFrame(() => {
        scrollerRef.current?.scrollTo({ top: scrollerRef.current.scrollHeight, behavior: "instant" })
        inputRef.current?.focus()
      })
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    requestAnimationFrame(() => {
      scrollerRef.current?.scrollTo({ top: scrollerRef.current.scrollHeight, behavior: "smooth" })
    })
  }, [messages, busy, open])

  const send = async (override) => {
    const content = String(override ?? draft).trim()
    if (!content || busy) return
    setError("")
    setDraft("")
    const userMsg = { role: "user", text: content }
    const nextMessages = [...messages, userMsg]
    setMessages(nextMessages)
    setBusy(true)
    try {
      const history = nextMessages
        .slice(-12, -1)
        .filter((m) => m && m.text)
        .map((m) => ({ role: m.role === "user" ? "user" : "model", text: m.text }))
      const res = await apiFetch("/api/assistant/chat", {
        method: "POST",
        body: { message: content, history },
      })
      const text = String(res?.text || "Sorry, I couldn't generate a response.")
      setMessages((prev) => [...prev, { role: "assistant", text }])
    } catch (err) {
      const msg = String(err?.message || "Something went wrong while contacting the assistant.")
      setError(msg)
      setMessages((prev) => [...prev, { role: "assistant", text: `⚠️ ${msg}` }])
    } finally {
      setBusy(false)
    }
  }

  const reset = () => {
    setMessages([GREETING])
    setError("")
  }

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  return (
    <>
      {/* Floating launcher button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`fixed bottom-6 right-6 z-[60] w-14 h-14 rounded-full grid place-items-center shadow-lg transition-all duration-200 ${
          open
            ? "bg-white border border-[#ECEEF6] text-[#4C5577] rotate-90"
            : "bg-gradient-to-br from-[#7C6BF0] to-[#5A47C7] text-white hover:scale-105"
        }`}
        aria-label={open ? "Close Evegah Assistant" : "Open Evegah Assistant"}
        title={open ? "Close" : "Ask Evegah Assistant"}
      >
        {open ? <X size={20} /> : (
          <>
            <MessageSquare size={20} />
            <span className="absolute top-0.5 right-0.5 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-white" />
          </>
        )}
      </button>

      {/* Chat panel */}
      {open ? (
        <div
          className="fixed bottom-24 right-6 z-[60] w-[min(380px,calc(100vw-2rem))] h-[min(560px,calc(100vh-8rem))] bg-white rounded-2xl border border-[#ECEEF6] shadow-2xl flex flex-col overflow-hidden"
          style={{ fontFamily: "'Inter', sans-serif" }}
          role="dialog"
          aria-label="Evegah Assistant"
        >
          {/* Header */}
          <div className="px-4 py-3 bg-gradient-to-r from-[#6A5ACD] to-[#5A47C7] text-white flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-full bg-white/15 grid place-items-center ring-2 ring-white/30">
              <Bot size={18} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13.5px] font-semibold leading-4">Evegah Assistant</p>
              <p className="text-[10.5px] text-white/80 inline-flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Online · powered by Gemini
              </p>
            </div>
            <button
              type="button"
              onClick={reset}
              title="Clear conversation"
              className="w-7 h-7 grid place-items-center rounded-lg text-white/80 hover:text-white hover:bg-white/15"
              aria-label="Clear conversation"
            >
              <RefreshCw size={14} />
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              title="Minimize"
              className="w-7 h-7 grid place-items-center rounded-lg text-white/80 hover:text-white hover:bg-white/15"
              aria-label="Minimize"
            >
              <Minus size={14} />
            </button>
          </div>

          {/* Message list */}
          <div
            ref={scrollerRef}
            className="flex-1 overflow-y-auto px-3 py-3 bg-[#FAFBFE] space-y-2"
          >
            {messages.map((m, i) => (
              <MessageBubble key={i} role={m.role} text={m.text} />
            ))}

            {busy ? (
              <div className="flex items-end gap-2">
                <span className="w-7 h-7 rounded-full bg-[#EFEBFA] grid place-items-center shrink-0">
                  <Bot size={13} className="text-[#6A5ACD]" />
                </span>
                <div className="rounded-2xl rounded-bl-md bg-white border border-[#ECEEF6] px-3 py-2 text-[12.5px] text-[#69718C]">
                  <span className="inline-flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B0B6CE] animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B0B6CE] animate-bounce" style={{ animationDelay: "120ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B0B6CE] animate-bounce" style={{ animationDelay: "240ms" }} />
                  </span>
                </div>
              </div>
            ) : null}
          </div>

          {/* Suggestion chips (only if conversation is fresh) */}
          {messages.length <= 1 && !busy ? (
            <div className="px-3 pb-2 flex items-center gap-1.5 overflow-x-auto bg-[#FAFBFE] shrink-0">
              <span className="text-[10.5px] text-[#69718C] inline-flex items-center gap-1 shrink-0">
                <Sparkles size={11} className="text-[#6A5ACD]" /> Try:
              </span>
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="whitespace-nowrap text-[11px] font-medium px-2.5 py-1 rounded-full bg-white border border-[#ECEEF6] text-[#4C5577] hover:bg-[#F5F3FF] hover:border-[#D9DDF0] hover:text-[#6A5ACD]"
                >
                  {s}
                </button>
              ))}
            </div>
          ) : null}

          {/* Input */}
          <div className="px-3 py-3 bg-white border-t border-[#ECEEF6] shrink-0">
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={onKeyDown}
                rows={1}
                placeholder="Ask Evegah Assistant…"
                disabled={busy}
                className="flex-1 resize-none border border-[#D9DDF0] rounded-xl px-3 py-2 text-[13px] text-[#1E2340] placeholder:text-[#B0B6CE] focus:outline-none focus:border-[#6A5ACD] max-h-[100px]"
              />
              <button
                type="button"
                onClick={() => send()}
                disabled={busy || !draft.trim()}
                className="w-10 h-10 rounded-xl bg-[#6A5ACD] text-white grid place-items-center shrink-0 hover:bg-[#5C4CC4] disabled:bg-[#D9DDF0] disabled:cursor-not-allowed"
                aria-label="Send"
              >
                <Send size={15} />
              </button>
            </div>
            {error ? (
              <p className="mt-1.5 text-[10.5px] text-[#DC2626]">{error}</p>
            ) : (
              <p className="mt-1.5 text-[10px] text-[#8D93AD]">Enter to send · Shift+Enter for newline</p>
            )}
          </div>
        </div>
      ) : null}
    </>
  )
}

function MessageBubble ({ role, text }) {
  if (role === "user") {
    return (
      <div className="flex items-end gap-2 justify-end">
        <div className="max-w-[78%] rounded-2xl rounded-br-md bg-[#6A5ACD] text-white px-3 py-2 text-[12.5px] leading-4 whitespace-pre-wrap">
          <MessageBody text={text} />
        </div>
      </div>
    )
  }
  return (
    <div className="flex items-end gap-2">
      <span className="w-7 h-7 rounded-full bg-[#EFEBFA] grid place-items-center shrink-0">
        <Bot size={13} className="text-[#6A5ACD]" />
      </span>
      <div className="max-w-[78%] rounded-2xl rounded-bl-md bg-white border border-[#ECEEF6] text-[#1E2340] px-3 py-2 text-[12.5px] leading-4 whitespace-pre-wrap">
        <MessageBody text={text} />
      </div>
    </div>
  )
}
