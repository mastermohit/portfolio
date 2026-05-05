'use client'

import { useState } from 'react'
import SectionHeader from '@/components/ui/SectionHeader'

const EVENTS = [
  {
    year: '2019', period: 'Year 1',
    title: 'Joined Appic Softwares',
    role: 'Junior Full Stack Developer',
    what: 'Started as a full-stack developer building client web apps. First exposure to production React + Node.js at scale.',
    decisions: 'Chose to go deep on JavaScript ecosystem rather than spreading across multiple languages. Invested heavily in React patterns.',
    problems: 'Handling cross-browser compatibility, learning Git workflows, managing client communication for the first time.',
    learnings: 'Shipping imperfect code on time > perfect code late. Version control discipline saves teams. Reading error messages carefully is a superpower.',
  },
  {
    year: '2020', period: 'Year 2',
    title: 'Backend & System Design Shift',
    role: 'Mid-Level Developer',
    what: 'Moved ownership to backend APIs and started thinking about system architecture. Built first production APIs serving real users.',
    decisions: "Invested time in understanding databases deeply — query optimization, indexing, schema design. Switched from REST patterns to REST best practices.",
    problems: "N+1 query problems, handling auth at scale, building reliable APIs that don't break on edge cases.",
    learnings: 'The database is the heart of the system. Bad schema decisions are expensive to reverse. API contracts matter — clients depend on stability.',
  },
  {
    year: '2021', period: 'Year 3',
    title: 'AWS & Cloud Infrastructure',
    role: 'Senior Developer',
    what: 'Took ownership of cloud infrastructure. Set up EC2, S3, RDS, deployed E360 Mart end-to-end on AWS.',
    decisions: 'Chose AWS for breadth of services. Started using Docker for local dev parity. Set up CI/CD pipelines for automated delivery.',
    problems: 'AWS costs creeping up, debugging distributed system issues, managing env configs across stages.',
    learnings: 'Infrastructure is code — treat it that way. Observability is not optional. Cost awareness from day one prevents surprises.',
  },
  {
    year: '2022', period: 'Year 4',
    title: 'Team Lead & Architecture Design',
    role: 'Project Lead & Mentor',
    what: 'Became team lead for a 10–15 developer team. Ran code reviews, architecture sessions, client delivery.',
    decisions: 'Established coding standards, PR review culture, weekly architecture sync. Introduced system design thinking to the team.',
    problems: 'Keeping team unblocked, managing scope creep, balancing technical debt vs velocity, communication with non-technical stakeholders.',
    learnings: 'Clarity of communication multiplies team output. Good architecture decisions at the start save 10x later. Mentoring is the highest-leverage activity.',
  },
  {
    year: '2023–24', period: 'Year 5+',
    title: 'AI Systems & Portfolio OS',
    role: 'Full Stack + AI Lead',
    what: "Started building AI-powered systems — LLM integrations, RAG pipelines, intelligent automation. Building Portfolio OS as a living system.",
    decisions: 'Committed to the AI-native development mindset. Learning MLOps, LLMOps, and agentic systems systematically — from foundations (math, ML) to advanced (agents).',
    problems: 'AI systems are non-deterministic — testing and reliability are open problems. LLM costs at scale need careful optimization.',
    learnings: "AI is not magic — it's engineering. The same systems thinking that makes good APIs makes good AI pipelines. The developer who understands both wins.",
  },
]

export default function TimelineSection() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null)

  return (
    <div className="h-full overflow-y-auto" style={{ padding: '48px 60px' }}>
      <SectionHeader label="TIMELINE" title="Work Timeline Engine" />
      <p className="font-grotesk text-[14px] mb-10 max-w-[500px]" style={{ color: '#555' }}>
        Not just experience. Every year includes decisions made, problems solved, and learnings internalized.
      </p>

      <div className="relative max-w-[800px]">
        {/* Vertical line */}
        <div
          className="absolute top-0 bottom-0 w-px"
          style={{ left: 80, background: 'var(--border)' }}
        />

        {EVENTS.map((ev, i) => (
          <div key={i} className="flex gap-10">
            {/* Year */}
            <div className="w-20 min-w-[80px] pt-5 text-right">
              <div className="font-jetbrains text-[12px] font-semibold" style={{ color: 'var(--accent)' }}>
                {ev.year}
              </div>
              <div className="font-jetbrains text-[9px]" style={{ color: '#444' }}>{ev.period}</div>
            </div>

            {/* Dot */}
            <div className="relative pt-[22px]">
              <div
                className="w-2.5 h-2.5 rounded-full transition-all duration-200"
                style={{
                  marginLeft: -5,
                  background: activeIdx === i ? 'var(--accent)' : 'var(--border2)',
                  border: '2px solid',
                  borderColor: activeIdx === i ? 'var(--accent)' : 'var(--border)',
                  position: 'relative',
                  zIndex: 2,
                  boxShadow: activeIdx === i ? '0 0 12px var(--accent-glow)' : 'none',
                }}
              />
            </div>

            {/* Content */}
            <div className="flex-1 pb-8 pt-3">
              <div
                className="cursor-pointer"
                onClick={() => setActiveIdx(activeIdx === i ? null : i)}
              >
                <div className="font-jetbrains text-[10px] mb-1" style={{ color: '#555' }}>{ev.role}</div>
                <div className="font-grotesk text-[16px] font-semibold mb-2" style={{ color: 'var(--text)' }}>{ev.title}</div>
                <div className="font-grotesk text-[13px] leading-relaxed" style={{ color: '#666' }}>{ev.what}</div>
              </div>

              {activeIdx === i && (
                <div className="mt-5 flex flex-col gap-3">
                  {[
                    { label: 'DECISIONS', text: ev.decisions, color: 'var(--accent2)' },
                    { label: 'PROBLEMS',  text: ev.problems,  color: '#ff4466' },
                    { label: 'LEARNINGS', text: ev.learnings, color: 'var(--accent)' },
                  ].map(block => (
                    <div
                      key={block.label}
                      className="rounded-lg"
                      style={{ background: 'var(--bg3)', border: '1px solid var(--border)', padding: '14px 18px' }}
                    >
                      <div className="font-jetbrains text-[9px] uppercase tracking-[0.08em] mb-1.5" style={{ color: block.color }}>
                        {block.label}
                      </div>
                      <div className="font-grotesk text-[13px] leading-relaxed" style={{ color: '#666' }}>
                        {block.text}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
