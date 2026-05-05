'use client'

import { useState } from 'react'
import SectionHeader from '@/components/ui/SectionHeader'

const GROUPS = [
  { id: 'all',      label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend',  label: 'Backend' },
  { id: 'cloud',    label: 'Cloud & DevOps' },
  { id: 'ai',       label: 'AI / ML' },
  { id: 'data',     label: 'Databases' },
]

const SKILLS = [
  { name: 'React.js',           level: 92, group: 'frontend', years: 3, evidence: 'E360 Mart, Nearshul, Klassbook',       growth: [40, 60, 78, 92] },
  { name: 'Next.js',            level: 80, group: 'frontend', years: 2, evidence: 'Production deployments',               growth: [30, 60, 80] },
  { name: 'TypeScript',         level: 78, group: 'frontend', years: 2, evidence: 'Daily usage in all projects',          growth: [20, 50, 78] },
  { name: 'Angular',            level: 70, group: 'frontend', years: 2, evidence: 'Client projects',                      growth: [30, 55, 70] },
  { name: 'Node.js / Express',  level: 90, group: 'backend',  years: 3, evidence: 'Nearshul, internal tools, APIs',       growth: [35, 65, 80, 90] },
  { name: 'NestJS',             level: 75, group: 'backend',  years: 2, evidence: 'Enterprise REST APIs',                 growth: [40, 75] },
  { name: 'Python / FastAPI',   level: 82, group: 'backend',  years: 2, evidence: 'ML APIs, automation scripts',          growth: [30, 60, 82] },
  { name: 'Django REST',        level: 80, group: 'backend',  years: 2, evidence: 'E360 Mart backend',                    growth: [40, 65, 80] },
  { name: 'AWS (EC2/S3/Lambda)',level: 85, group: 'cloud',    years: 3, evidence: 'Full infra for 3+ products',           growth: [30, 55, 75, 85] },
  { name: 'Docker',             level: 80, group: 'cloud',    years: 2, evidence: 'Container pipelines',                  growth: [40, 65, 80] },
  { name: 'Kubernetes',         level: 60, group: 'cloud',    years: 1, evidence: 'Orchestration experiments',            growth: [30, 60] },
  { name: 'CI/CD (Jenkins / GitLab)', level: 78, group: 'cloud', years: 2, evidence: 'Automated delivery pipelines',     growth: [40, 65, 78] },
  { name: 'LangChain',          level: 72, group: 'ai',       years: 1, evidence: 'RAG prototypes, agent chains',         growth: [30, 72] },
  { name: 'OpenAI APIs',        level: 80, group: 'ai',       years: 1, evidence: 'Integrated in multiple products',      growth: [40, 80] },
  { name: 'RAG Systems',        level: 68, group: 'ai',       years: 1, evidence: 'Document Q&A systems',                 growth: [25, 68] },
  { name: 'Scikit-learn / XGBoost', level: 65, group: 'ai',  years: 1, evidence: 'House Price Predictor ML',             growth: [30, 65] },
  { name: 'PostgreSQL',         level: 85, group: 'data',     years: 3, evidence: 'Primary DB for most projects',         growth: [40, 65, 78, 85] },
  { name: 'MongoDB',            level: 78, group: 'data',     years: 2, evidence: 'Document stores, flexible schema',     growth: [35, 60, 78] },
  { name: 'MySQL',              level: 82, group: 'data',     years: 3, evidence: 'E360 Mart, legacy systems',            growth: [40, 65, 82] },
]

function SkillCard({ skill }: { skill: typeof SKILLS[0] }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-[10px] transition-colors duration-150"
      style={{
        background: 'var(--bg3)',
        border: '1px solid',
        borderColor: hovered ? 'var(--border2)' : 'var(--border)',
        padding: '18px 22px',
      }}
    >
      <div className="flex justify-between items-baseline mb-2.5">
        <div className="font-grotesk text-[14px] font-medium" style={{ color: 'var(--text)' }}>{skill.name}</div>
        <div className="font-jetbrains text-[12px]" style={{ color: 'var(--accent)' }}>{skill.level}%</div>
      </div>
      {/* Progress bar */}
      <div
        className="h-[3px] rounded-sm mb-2.5 relative overflow-hidden"
        style={{ background: 'var(--bg4)' }}
      >
        <div
          className="absolute left-0 top-0 h-full rounded-sm transition-all duration-700"
          style={{ width: `${skill.level}%`, background: 'var(--accent)', boxShadow: '0 0 8px var(--accent-glow)' }}
        />
      </div>
      {/* Growth dots */}
      <div className="flex items-center gap-1 mb-2">
        <div className="font-jetbrains text-[9px] mr-1" style={{ color: '#444' }}>GROWTH</div>
        {skill.growth.map((g, i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: `rgba(var(--accent-rgb, 251,191,36), ${0.2 + (i / (skill.growth.length - 1)) * 0.8})`, opacity: 0.2 + (i / (skill.growth.length - 1)) * 0.8 }}
          />
        ))}
        <div className="font-jetbrains text-[9px] ml-0.5" style={{ color: '#444' }}>{skill.years}y</div>
      </div>
      <div className="font-jetbrains text-[10px]" style={{ color: '#444' }}>
        <span style={{ color: '#333' }}>used in: </span>{skill.evidence}
      </div>
    </div>
  )
}

export default function SkillsSection() {
  const [activeGroup, setActiveGroup] = useState('all')

  const filtered = activeGroup === 'all' ? SKILLS : SKILLS.filter(s => s.group === activeGroup)

  return (
    <div className="h-full overflow-y-auto" style={{ padding: '48px 60px' }}>
      <SectionHeader label="SKILLS" title="Skill Evolution System" />
      <p className="font-grotesk text-[14px] mb-8 max-w-[500px]" style={{ color: '#555' }}>
        Skills are living — tied to real usage, real projects, real growth over time.
      </p>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {GROUPS.map(g => (
          <button
            key={g.id}
            onClick={() => setActiveGroup(g.id)}
            className="font-jetbrains text-[11px] px-3.5 py-1.5 rounded-md cursor-pointer transition-all"
            style={{
              border: '1px solid',
              borderColor: activeGroup === g.id ? 'var(--accent)' : 'var(--border)',
              background: activeGroup === g.id ? 'var(--accent-dim)' : 'transparent',
              color: activeGroup === g.id ? 'var(--accent)' : '#555',
            }}
          >
            {g.label}
          </button>
        ))}
      </div>

      {/* Skills grid */}
      <div className="grid grid-cols-2 gap-3.5 max-w-[900px]">
        {filtered.map(skill => (
          <SkillCard key={skill.name} skill={skill} />
        ))}
      </div>
    </div>
  )
}
