'use client'

import { useState, useRef, useEffect } from 'react'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const QUICK_PROMPTS = [
  "What's your strongest tech skill?",
  "How do you approach system design?",
  "Tell me about your AI work",
  "What kind of teams have you led?",
  "What are you currently learning?",
  "Why should I hire you?",
]

export default function AIChatSection() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hey! I'm Mohit's AI layer — I can answer anything about his skills, projects, experience, or how he thinks about systems. What would you like to know?",
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  const send = async (text: string) => {
    if (!text.trim() || loading) return
    const userMsg: Message = { role: 'user', content: text }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      })
      const data = await res.json()
      const reply = data.response || data.error || 'Something went wrong. Try again.'
      setMessages(prev => [...prev, { role: 'assistant', content: reply }])
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Failed to connect. Please check your setup.' }])
    }
    setLoading(false)
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div
        className="flex-shrink-0 border-b"
        style={{ padding: '32px 60px 20px', borderColor: 'var(--border)' }}
      >
        <div className="font-jetbrains text-[10px] uppercase tracking-[0.1em] mb-1" style={{ color: 'var(--accent)' }}>
          AI LAYER
        </div>
        <h2 className="font-grotesk text-[22px] font-bold" style={{ color: 'var(--text)' }}>
          Chat with my Portfolio
        </h2>
        <div className="font-grotesk text-[13px] mt-1" style={{ color: '#555' }}>
          Ask anything about my work, skills, or how I think.
        </div>
      </div>

      {/* Quick prompts */}
      <div
        className="flex-shrink-0 flex gap-2 flex-wrap border-b"
        style={{ padding: '16px 60px', borderColor: 'var(--border)' }}
      >
        {QUICK_PROMPTS.map(p => (
          <button
            key={p}
            onClick={() => send(p)}
            className="font-jetbrains text-[10px] rounded-full px-3 py-1.5 cursor-pointer transition-all"
            style={{ border: '1px solid var(--border)', background: 'transparent', color: '#666' }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'var(--accent)'
              e.currentTarget.style.color = 'var(--accent)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = '#666'
            }}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto flex flex-col gap-5" style={{ padding: '24px 60px' }}>
        {messages.map((msg, i) => (
          <div
            key={i}
            className="flex gap-4"
            style={{ flexDirection: msg.role === 'user' ? 'row-reverse' : 'row' }}
          >
            {/* Avatar */}
            <div
              className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center font-jetbrains text-[11px]"
              style={{
                background: msg.role === 'user' ? 'var(--bg4)' : 'var(--accent-dim)',
                border: '1px solid',
                borderColor: msg.role === 'user' ? 'var(--border)' : 'var(--accent)',
                color: msg.role === 'user' ? '#555' : 'var(--accent)',
              }}
            >
              {msg.role === 'user' ? 'U' : 'M'}
            </div>
            {/* Bubble */}
            <div
              className="max-w-[65%]"
              style={{
                background: msg.role === 'user' ? 'var(--bg4)' : 'var(--bg3)',
                border: '1px solid',
                borderColor: msg.role === 'user' ? 'var(--border)' : 'var(--border2)',
                borderRadius: msg.role === 'user' ? '12px 12px 4px 12px' : '12px 12px 12px 4px',
                padding: '14px 18px',
              }}
            >
              <div
                className="font-grotesk text-[14px] leading-[1.7] whitespace-pre-wrap"
                style={{ color: msg.role === 'user' ? '#888' : 'var(--text)' }}
              >
                {msg.content}
              </div>
            </div>
          </div>
        ))}

        {/* Loading indicator */}
        {loading && (
          <div className="flex gap-4">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center font-jetbrains text-[11px]"
              style={{ background: 'var(--accent-dim)', border: '1px solid var(--accent)', color: 'var(--accent)' }}
            >
              M
            </div>
            <div
              className="rounded-[12px] rounded-tl-[4px] flex items-center gap-1.5"
              style={{ background: 'var(--bg3)', border: '1px solid var(--border2)', padding: '16px 20px' }}
            >
              {[0, 1, 2].map(j => (
                <div
                  key={j}
                  className="w-1.5 h-1.5 rounded-full animate-boot-pulse"
                  style={{ background: 'var(--accent)', animationDelay: `${j * 0.2}s` }}
                />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="flex-shrink-0 border-t" style={{ padding: '20px 60px', borderColor: 'var(--border)' }}>
        <div
          className="flex gap-3 rounded-[12px]"
          style={{ background: 'var(--bg3)', border: '1px solid var(--border2)', padding: '4px 4px 4px 18px' }}
        >
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input) } }}
            placeholder="Ask me anything about my work, skills, or how I think..."
            className="flex-1 bg-transparent border-none outline-none font-grotesk text-[14px]"
            style={{ color: 'var(--text)', padding: '10px 0' }}
          />
          <button
            onClick={() => send(input)}
            disabled={!input.trim() || loading}
            className="font-jetbrains text-[11px] font-semibold rounded-[10px] px-5 py-2.5 cursor-pointer transition-opacity"
            style={{
              background: 'var(--accent)',
              border: 'none',
              color: '#000',
              opacity: !input.trim() || loading ? 0.3 : 1,
            }}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  )
}
