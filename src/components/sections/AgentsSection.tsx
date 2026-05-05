'use client'

import { useState } from 'react'
import SectionHeader from '@/components/ui/SectionHeader'

type AgentStatus = 'conceptualized' | 'prototyping' | 'building'

const STATUS_COLORS: Record<AgentStatus, string> = {
  conceptualized: '#444',
  prototyping:    '#ffcc00',
  building:       'var(--accent)',
}

const AGENTS = [
  {
    name: 'DocRAG Agent',
    status: 'conceptualized' as AgentStatus,
    type: 'RAG + Retrieval',
    description: 'Ingests internal documentation (Notion, Confluence, GitHub READMEs), builds a vector index, and answers developer questions with citations. Knows which doc is outdated.',
    workflow: [
      'Ingest: Notion/Confluence/GitHub docs via API connectors',
      'Process: Chunk → embed → store in vector DB (pgvector / Pinecone)',
      'Query: Semantic search → retrieve top-k chunks → LLM synthesis',
      'Output: Answer with source citations + confidence score',
      'Memory: Tracks which questions fail → flags doc gaps to admins',
    ],
    usecase: 'Internal knowledge assistant for engineering teams. Reduces "where is X documented?" Slack messages by 80%.',
    tech: ['LangChain', 'OpenAI Embeddings', 'pgvector', 'FastAPI', 'Notion API'],
  },
  {
    name: 'CodeReview Agent',
    status: 'prototyping' as AgentStatus,
    type: 'Agentic Loop',
    description: 'Reads a PR diff, understands the full codebase context, and generates structured code review comments covering: logic errors, architecture concerns, performance, and security.',
    workflow: [
      'Trigger: GitHub webhook on PR open/update',
      'Context: Fetch full file + git history for changed files',
      'Analysis: Multi-pass LLM review — syntax, logic, design patterns',
      "Architecture check: Compare against team's documented standards",
      'Output: Structured PR comments with severity (info/warn/error)',
    ],
    usecase: 'First-pass code review on every PR. Gives junior devs instant detailed feedback. Senior devs focus on strategic review only.',
    tech: ['GitHub API', 'LangChain', 'GPT-4', 'AST parsing', 'Python'],
  },
  {
    name: 'DeployGuard Agent',
    status: 'conceptualized' as AgentStatus,
    type: 'Monitoring + Response',
    description: 'Monitors deployment pipelines and production systems. When anomalies are detected, it auto-investigates (logs, metrics, recent deploys) and proposes or executes remediation steps.',
    workflow: [
      'Monitor: Prometheus + CloudWatch metrics streaming',
      'Detect: Anomaly detection on error rates, latency, CPU',
      'Investigate: Query logs, compare with pre-deploy baseline',
      'Diagnose: Correlate with recent git commits / deploy events',
      'Respond: Alert with root cause + recommended action / auto-rollback',
    ],
    usecase: 'Reduces MTTR by 60%. On-call engineers get a pre-diagnosed incident, not a raw alert.',
    tech: ['Prometheus', 'AWS CloudWatch', 'LangChain', 'PagerDuty API', 'Python'],
  },
  {
    name: 'LearningPath Agent',
    status: 'building' as AgentStatus,
    type: 'Personalization',
    description: "Analyzes a developer's current skill level (via code, assessments, GitHub activity), maps gaps against a target role, and generates a personalized, week-by-week learning roadmap with curated resources.",
    workflow: [
      'Assess: GitHub activity analysis + skill self-assessment',
      'Map: Target role requirements from job descriptions via web scraping',
      'Gap analysis: Current vs. required skills — prioritized by impact',
      'Generate: Weekly learning plan with resources (free/paid)',
      'Track: Progress check-ins, plan adjustments based on completions',
    ],
    usecase: "Used in Portfolio OS for Mohit's own learning journey. Could become a SaaS for dev teams.",
    tech: ['OpenAI', 'GitHub API', 'FastAPI', 'PostgreSQL', 'LangChain'],
  },
]

export default function AgentsSection() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <div className="flex h-full overflow-hidden">
      {/* Agent list */}
      <div
        className="overflow-y-auto transition-all duration-200"
        style={{
          width: active !== null ? 300 : '100%',
          minWidth: active !== null ? 300 : undefined,
          borderRight: active !== null ? '1px solid var(--border)' : 'none',
          padding: active !== null ? '48px 24px 48px 60px' : '48px 60px',
        }}
      >
        <SectionHeader label="AGENTS" title="AI Agent Systems" />
        {active === null && (
          <p className="font-grotesk text-[14px] mb-8 max-w-[500px]" style={{ color: '#555' }}>
            Agents built and conceptualized — autonomous systems that do real work.
          </p>
        )}
        <div className="flex flex-col gap-3">
          {AGENTS.map((ag, i) => (
            <div
              key={i}
              onClick={() => setActive(active === i ? null : i)}
              className="rounded-[10px] cursor-pointer transition-all"
              style={{
                background: active === i ? 'var(--accent-dim)' : 'var(--bg3)',
                border: '1px solid',
                borderColor: active === i ? 'var(--accent)' : 'var(--border)',
                padding: '20px 24px',
              }}
            >
              <div className="flex justify-between items-start mb-1.5">
                <div className="font-grotesk text-[15px] font-semibold" style={{ color: 'var(--text)' }}>
                  {ag.name}
                </div>
                <span className="flex items-center gap-1.5 font-jetbrains text-[9px]" style={{ color: '#555' }}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: STATUS_COLORS[ag.status] }} />
                  {ag.status}
                </span>
              </div>
              <div className="font-jetbrains text-[10px] mb-2" style={{ color: '#555' }}>{ag.type}</div>
              {active === null && (
                <div className="font-grotesk text-[13px] leading-relaxed" style={{ color: '#666' }}>
                  {ag.description}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Agent detail */}
      {active !== null && AGENTS[active] && (
        <div className="flex-1 overflow-y-auto" style={{ padding: '48px 48px' }}>
          <button
            onClick={() => setActive(null)}
            className="bg-transparent border-none cursor-pointer font-jetbrains text-[11px] mb-6"
            style={{ color: '#555' }}
          >
            ← back
          </button>

          <div className="font-jetbrains text-[10px] tracking-[0.08em] mb-2" style={{ color: 'var(--accent)' }}>
            AGENT BLUEPRINT
          </div>
          <h2 className="font-grotesk text-[26px] font-bold mb-1" style={{ color: 'var(--text)' }}>
            {AGENTS[active].name}
          </h2>
          <div className="font-jetbrains text-[11px] mb-5" style={{ color: '#555' }}>{AGENTS[active].type}</div>
          <p className="font-grotesk text-[14px] leading-[1.7] mb-7" style={{ color: '#777' }}>
            {AGENTS[active].description}
          </p>

          {/* Workflow */}
          <div className="mb-6">
            <div className="font-jetbrains text-[10px] uppercase tracking-[0.08em] mb-3.5" style={{ color: '#444' }}>
              WORKFLOW
            </div>
            <div className="flex flex-col gap-2">
              {AGENTS[active].workflow.map((step, i) => (
                <div key={i} className="flex gap-3.5 items-start">
                  <div
                    className="w-[22px] h-[22px] rounded-full flex-shrink-0 flex items-center justify-center font-jetbrains text-[9px] mt-0.5"
                    style={{ background: 'var(--bg4)', border: '1px solid var(--border)', color: 'var(--accent)' }}
                  >
                    {i + 1}
                  </div>
                  <div className="font-grotesk text-[13px] leading-relaxed pt-0.5" style={{ color: '#777' }}>
                    {step}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Use case */}
          <div
            className="rounded-lg mb-5"
            style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderLeft: '3px solid var(--accent2)', padding: '16px 20px' }}
          >
            <div className="font-jetbrains text-[10px] mb-2" style={{ color: 'var(--accent2)' }}>USE CASE</div>
            <div className="font-grotesk text-[13px] leading-relaxed" style={{ color: '#777' }}>
              {AGENTS[active].usecase}
            </div>
          </div>

          {/* Tech stack */}
          <div>
            <div className="font-jetbrains text-[10px] mb-2.5" style={{ color: '#444' }}>TECH STACK</div>
            <div className="flex gap-2 flex-wrap">
              {AGENTS[active].tech.map(t => (
                <span
                  key={t}
                  className="font-jetbrains text-[11px] rounded px-2.5 py-1"
                  style={{ border: '1px solid var(--border)', color: '#666' }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
