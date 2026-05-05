'use client'

import { useState } from 'react'
import SectionHeader from '@/components/ui/SectionHeader'

type IdeaStatus = 'raw' | 'thinking' | 'building'
type IdeaTag = 'product' | 'system' | 'agent' | 'learning'

const STATUS_COLORS: Record<IdeaStatus, string> = {
  raw:      '#444',
  thinking: '#ffcc00',
  building: 'var(--accent)',
}

const IDEAS: { tag: IdeaTag; status: IdeaStatus; title: string; body: string; sparked: string }[] = [
  {
    tag: 'product', status: 'raw',
    title: 'Dev Intelligence Platform',
    body: "A SaaS that analyzes a developer's GitHub activity, PRs, and commit patterns to generate real-time skill insights, team performance metrics, and personalized learning paths. Think: developer analytics meets AI coaching.",
    sparked: 'Tired of guessing skill levels in interviews. Data should tell the story.',
  },
  {
    tag: 'system', status: 'thinking',
    title: 'Multi-tenant LLM Gateway',
    body: 'An API gateway layer that sits in front of multiple LLM providers (OpenAI, Anthropic, local models). Routes requests based on cost, latency, capability. Adds caching, rate limiting, audit logging. Every company building AI products needs this.',
    sparked: 'Every project I build hits the same LLM infrastructure problems.',
  },
  {
    tag: 'agent', status: 'raw',
    title: 'Code Review Agent',
    body: 'An AI agent that does async code reviews — not just syntax, but system design feedback. Understands the codebase context, flags architectural decisions, suggests alternatives. Runs on every PR, gives structured feedback in minutes.',
    sparked: 'I spend 40% of my lead time on code reviews. What if AI did the first pass?',
  },
  {
    tag: 'product', status: 'building',
    title: 'Portfolio OS',
    body: "A living portfolio system that evolves based on activity — not a static page but a personal OS. Tracks learnings, projects, skills over time. Has an AI layer that answers questions about you. Shows thinking, not just work history.",
    sparked: "Every portfolio looks the same. They're CVs with better CSS.",
  },
  {
    tag: 'system', status: 'thinking',
    title: 'RAG-as-a-Service for Internal Docs',
    body: 'Companies have knowledge locked in Notion, Confluence, Slack, GitHub. A service that ingests all of it, builds a unified knowledge graph, and lets teams query their internal brain via chat. Better than search, cheaper than hiring more PMs.',
    sparked: 'Every company has the same problem: knowledge is scattered, undiscoverable.',
  },
  {
    tag: 'learning', status: 'raw',
    title: 'ML Model Explainability Dashboard',
    body: 'A visualization layer for ML models that helps non-technical stakeholders understand why a model made a prediction. SHAP values + natural language explanation + interactive feature exploration.',
    sparked: 'Working on House Price Predictor — explaining predictions to non-ML people is hard.',
  },
]

const TAGS = ['all', 'product', 'system', 'agent', 'learning'] as const

export default function IdeasSection() {
  const [filter, setFilter] = useState<'all' | IdeaTag>('all')

  const filtered = filter === 'all' ? IDEAS : IDEAS.filter(i => i.tag === filter)

  return (
    <div className="h-full overflow-y-auto" style={{ padding: '48px 60px' }}>
      <SectionHeader label="IDEAS" title="Thinking Space" />
      <p className="font-grotesk text-[14px] mb-2 max-w-[500px]" style={{ color: '#555' }}>
        Raw ideas, not polished decks. This is the sketchpad — things being thought, explored, built.
      </p>

      {/* Status legend */}
      <div className="flex gap-4 mb-8 font-jetbrains text-[10px]">
        {(Object.entries(STATUS_COLORS) as [IdeaStatus, string][]).map(([status, color]) => (
          <span key={status} className="flex items-center gap-1.5" style={{ color: '#444' }}>
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: color }} />
            {status}
          </span>
        ))}
      </div>

      {/* Filter tags */}
      <div className="flex gap-2 mb-8">
        {TAGS.map(t => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className="font-jetbrains text-[10px] rounded-md px-3 py-1 cursor-pointer transition-all"
            style={{
              border: '1px solid',
              borderColor: filter === t ? 'var(--accent)' : 'var(--border)',
              background: filter === t ? 'var(--accent-dim)' : 'transparent',
              color: filter === t ? 'var(--accent)' : '#555',
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Ideas grid */}
      <div className="grid grid-cols-2 gap-4 max-w-[900px]">
        {filtered.map((idea, i) => (
          <div
            key={i}
            className="rounded-[10px]"
            style={{ background: 'var(--bg3)', border: '1px solid var(--border)', padding: '22px 24px' }}
          >
            <div className="flex justify-between mb-3">
              <span
                className="font-jetbrains text-[9px] uppercase rounded px-2 py-0.5"
                style={{ background: 'var(--bg4)', color: '#555', border: '1px solid var(--border)' }}
              >
                {idea.tag}
              </span>
              <span className="flex items-center gap-1.5 font-jetbrains text-[9px]" style={{ color: '#444' }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: STATUS_COLORS[idea.status] }} />
                {idea.status}
              </span>
            </div>
            <div className="font-grotesk text-[15px] font-semibold mb-2.5" style={{ color: 'var(--text)' }}>
              {idea.title}
            </div>
            <div className="font-grotesk text-[13px] leading-relaxed mb-4" style={{ color: '#666' }}>
              {idea.body}
            </div>
            <div className="border-t pt-3" style={{ borderColor: 'var(--border)' }}>
              <div className="font-jetbrains text-[9px] mb-1" style={{ color: '#444' }}>SPARKED BY</div>
              <div className="font-jetbrains text-[11px] italic" style={{ color: '#555' }}>
                &ldquo;{idea.sparked}&rdquo;
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
