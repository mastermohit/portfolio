'use client'

import { useState } from 'react'
import SectionHeader from '@/components/ui/SectionHeader'

const PROJECTS = [
  {
    id: 'e360',
    name: 'E360 Mart',
    type: 'E-Commerce Platform',
    status: 'Shipped',
    stack: ['React.js', 'Django REST', 'MySQL', 'AWS S3', 'React Native'],
    description: 'Full-scale e-commerce system with vendor management, admin dashboard, and mobile integration.',
    architecture: [
      { layer: 'Frontend',  detail: 'React.js SPA + React Native mobile app, shared Redux store' },
      { layer: 'API Layer', detail: 'Django REST Framework — vendor, admin, and customer APIs' },
      { layer: 'Database',  detail: 'MySQL — normalized schema for products, orders, vendors' },
      { layer: 'Storage',   detail: 'AWS S3 for all media, CloudFront CDN for delivery' },
      { layer: 'Comms',     detail: 'SendGrid for transactional email, Google Maps for delivery' },
    ],
    decisions: 'Chose DRF for rapid API development and Django ORM for complex relational data. MySQL over Postgres for team familiarity.',
    tradeoffs: 'Monolithic backend — faster delivery at the cost of scalability. Would split vendor/admin/customer APIs into microservices at scale.',
    outcomes: 'Full production deployment. Multi-vendor marketplace with thousands of SKUs. Mobile app integrated.',
  },
  {
    id: 'nearshul',
    name: 'Nearshul',
    type: 'Real Estate Discovery',
    status: 'Shipped',
    stack: ['React.js', 'Node.js', 'Google Maps API'],
    description: 'Real estate discovery platform with advanced filtering and map-based search.',
    architecture: [
      { layer: 'Frontend',  detail: 'React.js with Google Maps SDK, complex filter state via Context' },
      { layer: 'API Layer', detail: 'Node.js / Express REST APIs — search, filter, auth' },
      { layer: 'Maps Layer',detail: 'Google Maps API with custom polygon overlays and clustering' },
      { layer: 'Search',    detail: 'Indexed property search with geo-based radius queries' },
    ],
    decisions: 'Chose Google Maps over Mapbox for reliability and better Indian coverage. Client-side filter state for instant UX.',
    tradeoffs: 'Heavy client-side computation for map interactions — fine at current scale, would offload to spatial DB (PostGIS) at larger scale.',
    outcomes: 'Live platform serving property buyers with complex geo-based search. Sub-200ms filter response time.',
  },
  {
    id: 'klassbook',
    name: 'Klassbook',
    type: 'Virtual Learning Platform',
    status: 'Shipped',
    stack: ['React.js', 'Node.js / APIs', 'PostgreSQL', 'AWS'],
    description: 'Interactive learning platform for early education — teachers, students, content sharing.',
    architecture: [
      { layer: 'Frontend', detail: 'React.js with role-based UIs (student/teacher/admin)' },
      { layer: 'Backend',  detail: 'Node.js APIs — user management, content, events, marketplace' },
      { layer: 'Database', detail: 'PostgreSQL — content hierarchy, user relationships, events' },
      { layer: 'Content',  detail: 'Rich text editor, media uploads, S3 storage' },
    ],
    decisions: 'Multi-role system handled via RBAC middleware. PostgreSQL chosen for complex content relationships.',
    tradeoffs: 'Early single-service architecture — works at current scale. Event system would benefit from async queue at higher load.',
    outcomes: 'Live platform with teacher-student community. Content marketplace generating revenue for educators.',
  },
  {
    id: 'houseml',
    name: 'House Price Predictor',
    type: 'ML System',
    status: 'In Progress',
    stack: ['Scikit-learn', 'XGBoost', 'Pandas', 'FastAPI', 'Python'],
    description: 'ML system to predict house prices with confidence intervals, served via API.',
    architecture: [
      { layer: 'Data Layer', detail: 'Pandas pipeline — cleaning, feature engineering, encoding' },
      { layer: 'Model',      detail: 'XGBoost regressor + Scikit-learn pipeline for reproducibility' },
      { layer: 'API',        detail: 'FastAPI endpoint — accepts property features, returns price + CI' },
      { layer: 'Output',     detail: 'Predicted price, confidence interval, top feature influences' },
    ],
    decisions: 'XGBoost for structured tabular data — outperforms linear models on housing data. FastAPI for async, typed, auto-documented API.',
    tradeoffs: 'Model retraining is manual — would add MLflow and automated retraining pipeline in production.',
    outcomes: 'Working API with meaningful confidence intervals. Foundation for production ML deployment learning.',
  },
]

export default function ProjectsSection() {
  const [active, setActive] = useState<string | null>(null)
  const activeProject = PROJECTS.find(p => p.id === active) ?? null

  return (
    <div className="flex h-full overflow-hidden">
      {/* Project list */}
      <div
        className="overflow-y-auto transition-all duration-200"
        style={{
          width: active ? 280 : '100%',
          minWidth: active ? 280 : 'auto',
          borderRight: active ? '1px solid var(--border)' : 'none',
          padding: active ? '48px 24px 48px 60px' : '48px 60px',
        }}
      >
        <SectionHeader label="PROJECTS" title="Shipped Systems" />
        <div className="flex flex-col gap-3">
          {PROJECTS.map(p => (
            <div
              key={p.id}
              onClick={() => setActive(active === p.id ? null : p.id)}
              className="rounded-[10px] cursor-pointer transition-all"
              style={{
                background: active === p.id ? 'var(--accent-dim)' : 'var(--bg3)',
                border: '1px solid',
                borderColor: active === p.id ? 'var(--accent)' : 'var(--border)',
                padding: '20px 24px',
              }}
            >
              <div className="flex justify-between items-start mb-1.5">
                <div
                  className="font-grotesk font-semibold"
                  style={{ fontSize: active ? 14 : 16, color: 'var(--text)' }}
                >
                  {p.name}
                </div>
                <span
                  className="font-jetbrains text-[9px] rounded px-2 py-0.5"
                  style={{
                    background: p.status === 'Shipped' ? 'rgba(0,255,136,0.1)' : 'rgba(255,204,0,0.1)',
                    color: p.status === 'Shipped' ? 'var(--accent)' : '#ffcc00',
                    border: '1px solid',
                    borderColor: p.status === 'Shipped' ? 'rgba(0,255,136,0.3)' : 'rgba(255,204,0,0.3)',
                  }}
                >
                  {p.status}
                </span>
              </div>
              <div className="font-jetbrains text-[10px] mb-2" style={{ color: '#555' }}>{p.type}</div>
              {!active && (
                <p className="font-grotesk text-[13px] leading-relaxed mb-3" style={{ color: '#666' }}>
                  {p.description}
                </p>
              )}
              <div className="flex gap-1.5 flex-wrap">
                {p.stack.slice(0, active ? 3 : 5).map(t => (
                  <span
                    key={t}
                    className="font-jetbrains text-[10px] rounded-sm px-2 py-0.5"
                    style={{ border: '1px solid var(--border)', color: '#666' }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project detail panel */}
      {activeProject && (
        <div className="flex-1 overflow-y-auto" style={{ padding: '48px 48px' }}>
          <button
            onClick={() => setActive(null)}
            className="bg-transparent border-none cursor-pointer font-jetbrains text-[11px] flex items-center gap-1.5 mb-6"
            style={{ color: '#555' }}
          >
            ← close
          </button>

          <div className="font-jetbrains text-[10px] tracking-[0.08em] mb-2" style={{ color: 'var(--accent)' }}>
            PROJECT DEEP DIVE
          </div>
          <h2 className="font-grotesk text-[28px] font-bold mb-1" style={{ color: 'var(--text)' }}>
            {activeProject.name}
          </h2>
          <div className="font-jetbrains text-[11px] mb-6" style={{ color: '#555' }}>{activeProject.type}</div>
          <p className="font-grotesk text-[14px] leading-[1.7] mb-8" style={{ color: '#777' }}>
            {activeProject.description}
          </p>

          {/* Architecture */}
          <div className="mb-7">
            <div className="font-jetbrains text-[10px] uppercase tracking-[0.08em] mb-3" style={{ color: '#444' }}>
              Architecture
            </div>
            <div className="flex flex-col gap-2">
              {activeProject.architecture.map((a, i) => (
                <div
                  key={i}
                  className="flex overflow-hidden rounded-lg"
                  style={{ background: 'var(--bg3)', border: '1px solid var(--border)' }}
                >
                  <div
                    className="font-jetbrains text-[10px] px-3.5 py-2.5 min-w-[100px]"
                    style={{ background: 'var(--bg4)', borderRight: '1px solid var(--border)', color: 'var(--accent)' }}
                  >
                    {a.layer}
                  </div>
                  <div className="font-grotesk text-[13px] px-4 py-2.5 flex items-center" style={{ color: '#777' }}>
                    {a.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Decisions + Trade-offs */}
          <div className="grid grid-cols-2 gap-4 mb-7">
            {[
              { label: 'Tech Decisions', text: activeProject.decisions, color: 'var(--accent2)' },
              { label: 'Trade-offs',     text: activeProject.tradeoffs, color: '#ffcc00' },
            ].map(block => (
              <div
                key={block.label}
                className="rounded-lg"
                style={{ background: 'var(--bg3)', border: '1px solid var(--border)', padding: '18px 20px' }}
              >
                <div className="font-jetbrains text-[10px] uppercase tracking-[0.06em] mb-2" style={{ color: block.color }}>
                  {block.label}
                </div>
                <div className="font-grotesk text-[13px] leading-relaxed" style={{ color: '#666' }}>{block.text}</div>
              </div>
            ))}
          </div>

          {/* Outcomes */}
          <div
            className="rounded-lg"
            style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderLeft: '3px solid var(--accent)', padding: '18px 20px' }}
          >
            <div className="font-jetbrains text-[10px] uppercase tracking-[0.06em] mb-2" style={{ color: 'var(--accent)' }}>
              OUTCOMES
            </div>
            <div className="font-grotesk text-[14px] leading-relaxed" style={{ color: '#888' }}>
              {activeProject.outcomes}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
