'use client'

import { useState } from 'react'
import SectionHeader from '@/components/ui/SectionHeader'

type LogType = 'insight' | 'note' | 'learning'
type LogTag = 'ai' | 'systems' | 'engineering' | 'leadership'

const TYPE_COLORS: Record<LogType, string> = {
  insight:  'var(--accent)',
  note:     'var(--accent2)',
  learning: '#ffcc00',
}

const LOGS: { date: string; tag: LogTag; title: string; body: string; type: LogType }[] = [
  {
    date: 'Apr 2026', tag: 'ai', type: 'insight',
    title: "RAG isn't just vector search",
    body: "The retrieval step is only 30% of the problem. Chunking strategy, embedding model choice, reranking, and how you synthesize retrieved context matters far more. Naive RAG fails silently.",
  },
  {
    date: 'Apr 2026', tag: 'systems', type: 'insight',
    title: 'The 3-tier architecture smell',
    body: "When your \"service layer\" is just passing data between controller and repository without any business logic, you haven't made a service layer — you've made indirection. Layers need responsibility.",
  },
  {
    date: 'Mar 2026', tag: 'leadership', type: 'note',
    title: 'Clarity multiplies velocity',
    body: "A team that has clear requirements, clear ownership, and a clear definition of done moves 3x faster than a \"talented\" team with ambiguous goals. The lead's job is clarity, not output.",
  },
  {
    date: 'Mar 2026', tag: 'ai', type: 'insight',
    title: 'LLM context window is your query plan',
    body: 'How you arrange information in an LLM prompt is exactly like planning a SQL query. What you put first, what you emphasize, what you omit — all of it affects output quality dramatically.',
  },
  {
    date: 'Feb 2026', tag: 'engineering', type: 'learning',
    title: 'XGBoost on tabular data still wins',
    body: 'For structured/tabular prediction problems, gradient boosted trees (XGBoost, LightGBM) consistently outperform neural nets. Deep learning is not the default answer for every ML problem.',
  },
  {
    date: 'Feb 2026', tag: 'systems', type: 'insight',
    title: "Idempotency is a contract, not a feature",
    body: 'Any API that can be retried must be idempotent by design. This means thinking about it at the data model level, not just the endpoint level. Most bugs in distributed systems trace back to missing idempotency.',
  },
  {
    date: 'Jan 2026', tag: 'leadership', type: 'note',
    title: 'The rubber duck is the most underrated tool',
    body: "Explaining a problem clearly — to anyone — forces you to structure your thinking. Half of the \"hard problems\" I've helped juniors with dissolved the moment they articulated them precisely.",
  },
  {
    date: 'Jan 2026', tag: 'engineering', type: 'learning',
    title: 'Docker layer caching is an optimization problem',
    body: 'Order your Dockerfile instructions from least-to-most frequently changing. COPY package.json before COPY src/ — saves 80% of build time on code changes.',
  },
  {
    date: 'Dec 2025', tag: 'ai', type: 'insight',
    title: 'Agents are just loops with memory',
    body: 'At their core, AI agents are: observe → think → act → repeat. The complexity comes from memory management, tool reliability, and stopping conditions. Understanding the loop is the prerequisite.',
  },
]

const TAGS = ['all', 'ai', 'systems', 'engineering', 'leadership'] as const

export default function MemorySection() {
  const [activeTag, setActiveTag] = useState<'all' | LogTag>('all')

  const filtered = activeTag === 'all' ? LOGS : LOGS.filter(l => l.tag === activeTag)

  return (
    <div className="h-full overflow-y-auto" style={{ padding: '48px 60px' }}>
      <SectionHeader label="MEMORY" title="Learning Log" />
      <p className="font-grotesk text-[14px] mb-2 max-w-[500px]" style={{ color: '#555' }}>
        Insights, notes, and learnings — the knowledge layer that feeds into how I think.
      </p>

      {/* Type legend */}
      <div className="flex gap-4 mb-6 font-jetbrains text-[10px]">
        {(Object.entries(TYPE_COLORS) as [LogType, string][]).map(([type, color]) => (
          <span key={type} className="flex items-center gap-1.5" style={{ color: '#444' }}>
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: color }} />
            {type}
          </span>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-8">
        {TAGS.map(t => (
          <button
            key={t}
            onClick={() => setActiveTag(t)}
            className="font-jetbrains text-[10px] rounded-md px-3 py-1 cursor-pointer transition-all"
            style={{
              border: '1px solid',
              borderColor: activeTag === t ? 'var(--accent)' : 'var(--border)',
              background: activeTag === t ? 'var(--accent-dim)' : 'transparent',
              color: activeTag === t ? 'var(--accent)' : '#555',
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Log entries */}
      <div className="flex flex-col gap-3 max-w-[760px]">
        {filtered.map((log, i) => (
          <div
            key={i}
            className="rounded-[10px]"
            style={{
              background: 'var(--bg3)',
              border: '1px solid var(--border)',
              borderLeft: `3px solid ${TYPE_COLORS[log.type]}`,
              padding: '20px 24px',
            }}
          >
            <div className="flex justify-between items-center mb-2.5">
              <div className="flex gap-2 items-center">
                <span
                  className="font-jetbrains text-[9px] uppercase tracking-[0.06em]"
                  style={{ color: TYPE_COLORS[log.type] }}
                >
                  {log.type}
                </span>
                <span
                  className="font-jetbrains text-[9px] rounded-sm px-1.5 py-0.5"
                  style={{ border: '1px solid var(--border)', color: '#444' }}
                >
                  {log.tag}
                </span>
              </div>
              <div className="font-jetbrains text-[10px]" style={{ color: '#333' }}>{log.date}</div>
            </div>
            <div className="font-grotesk text-[15px] font-semibold mb-2" style={{ color: 'var(--text)' }}>
              {log.title}
            </div>
            <div className="font-grotesk text-[13px] leading-[1.7]" style={{ color: '#666' }}>
              {log.body}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
