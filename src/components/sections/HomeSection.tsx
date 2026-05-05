'use client'

import { useState, useEffect } from 'react'
import type { Landing, VisitorType } from '@/lib/types'

const LINES: Record<VisitorType, string> = {
  recruiter: "I build production-ready systems — full-stack, cloud-native, AI-integrated. Ready to lead and deliver.",
  developer: "Let's talk system design, architecture trade-offs, and AI-powered backends. Always learning.",
  founder:   "I turn complex ideas into scalable products. From 0→1 and beyond, with a team or solo.",
}

const VISITOR_TYPES = [
  { id: 'recruiter' as VisitorType, label: 'Recruiter', icon: '◈' },
  { id: 'developer' as VisitorType, label: 'Developer', icon: '◎' },
  { id: 'founder'   as VisitorType, label: 'Founder',   icon: '◇' },
]

const STATS = [
  { label: 'Years exp',       val: '3+' },
  { label: 'Team size led',   val: '10–15' },
  { label: 'Projects shipped', val: '20+' },
  { label: 'AI systems built', val: '∞' },
]

interface HomeSectionProps {
  landing: Landing
  visitorType: VisitorType
  onVisitorChange: (v: VisitorType) => void
  bootDone: boolean
}

function VisitorSelector({ visitorType, onVisitorChange }: { visitorType: VisitorType; onVisitorChange: (v: VisitorType) => void }) {
  return (
    <div>
      <div className="font-jetbrains text-[10px] uppercase tracking-[0.08em] mb-2" style={{ color: '#444' }}>
        I am a:
      </div>
      <div className="flex gap-2">
        {VISITOR_TYPES.map(t => (
          <button
            key={t.id}
            onClick={() => onVisitorChange(t.id)}
            className="flex items-center gap-1.5 font-jetbrains text-[11px] px-4 py-1.5 rounded-md cursor-pointer transition-all"
            style={{
              border: '1px solid',
              borderColor: visitorType === t.id ? 'var(--accent)' : 'var(--border2)',
              background: visitorType === t.id ? 'var(--accent-dim)' : 'transparent',
              color: visitorType === t.id ? 'var(--accent)' : '#555',
            }}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function HomeSection({ landing, visitorType, onVisitorChange, bootDone }: HomeSectionProps) {
  const [typed, setTyped] = useState('')
  const [phase, setPhase] = useState(0)
  const [showContent, setShowContent] = useState(landing !== 'boot')
  const [time, setTime] = useState(new Date())

  const tagline = LINES[visitorType]

  useEffect(() => {
    setShowContent(landing !== 'boot' || bootDone)
  }, [landing, bootDone])

  useEffect(() => {
    if (!showContent) return
    let i = 0
    setTyped('')
    setPhase(0)
    const interval = setInterval(() => {
      i++
      setTyped(tagline.slice(0, i))
      if (i >= tagline.length) { setPhase(1); clearInterval(interval) }
    }, 22)
    return () => clearInterval(interval)
  }, [showContent, visitorType, tagline])

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const hour = time.getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  if (!showContent) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="font-jetbrains text-[13px] text-[#333]">booting system...</div>
      </div>
    )
  }

  if (landing === 'dashboard') {
    return (
      <div className="h-full overflow-y-auto" style={{ padding: '40px 60px' }}>
        <div className="font-jetbrains text-[11px] tracking-[0.08em] mb-2" style={{ color: 'var(--accent)' }}>
          DASHBOARD — {time.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </div>
        <h1 className="font-grotesk text-[48px] font-bold leading-tight mb-2" style={{ color: 'var(--text)' }}>
          Mohit
        </h1>
        <div className="font-jetbrains text-[12px] mb-10" style={{ color: '#666' }}>
          Full Stack Developer · Project Lead · AI Systems Builder
        </div>
        <div className="grid grid-cols-4 gap-4 mb-10">
          {STATS.map(s => (
            <div key={s.label} className="rounded-[10px] p-5" style={{ background: 'var(--bg3)', border: '1px solid var(--border)' }}>
              <div className="font-jetbrains text-[28px] font-semibold mb-1" style={{ color: 'var(--accent)' }}>{s.val}</div>
              <div className="font-jetbrains text-[10px] uppercase tracking-[0.06em]" style={{ color: '#555' }}>{s.label}</div>
            </div>
          ))}
        </div>
        <VisitorSelector visitorType={visitorType} onVisitorChange={onVisitorChange} />
        <div className="mt-6 font-grotesk text-[18px] leading-relaxed max-w-[600px]" style={{ color: 'var(--text-dim)' }}>
          {tagline}
        </div>
      </div>
    )
  }

  if (landing === 'ambient') {
    return (
      <div className="h-full flex flex-col justify-center relative overflow-hidden" style={{ padding: '60px 80px' }}>
        <div
          className="absolute rounded-full pointer-events-none"
          style={{ top: -200, right: -200, width: 600, height: 600, background: 'var(--accent-glow)', filter: 'blur(120px)' }}
        />
        <div className="font-jetbrains text-[11px] uppercase tracking-[0.1em] mb-6" style={{ color: 'var(--accent)' }}>
          {greeting.toUpperCase()} — {time.toLocaleTimeString('en-US', { hour12: false })}
        </div>
        <h1 className="font-grotesk text-[72px] font-bold leading-none mb-4" style={{ letterSpacing: '-0.02em' }}>
          I&apos;m <span style={{ color: 'var(--accent)' }}>Mohit.</span>
        </h1>
        <div className="font-grotesk text-[22px] mb-12 leading-relaxed max-w-[600px]" style={{ color: '#666' }}>
          Full Stack Developer · Project Lead · AI Systems Builder
        </div>
        <VisitorSelector visitorType={visitorType} onVisitorChange={onVisitorChange} />
        <div className="mt-8 font-grotesk text-[18px] leading-relaxed max-w-[560px] min-h-[56px]" style={{ color: 'var(--text-dim)' }}>
          {typed}
          <span style={{ opacity: phase === 1 ? 0 : 1, color: 'var(--accent)' }}>|</span>
        </div>
      </div>
    )
  }

  // Default: boot/terminal style
  return (
    <div className="h-full flex flex-col justify-center relative" style={{ padding: '60px 80px' }}>
      <div className="font-jetbrains text-[12px] mb-8" style={{ color: '#333' }}>
        <span style={{ color: 'var(--accent)' }}>mohit@portfolio-os</span>
        <span style={{ color: '#444' }}>:</span>
        <span style={{ color: '#5555ff' }}>~</span>
        <span style={{ color: '#444' }}>$</span>
        <span style={{ color: '#555' }}> whoami</span>
      </div>
      <h1
        className="font-grotesk font-bold leading-none mb-3"
        style={{ fontSize: 80, letterSpacing: '-0.03em', color: 'var(--text)' }}
      >
        Mohit
      </h1>
      <div className="font-jetbrains text-[14px] mb-4 tracking-[0.05em]" style={{ color: 'var(--accent)' }}>
        Full Stack Developer · Project Lead · AI Systems Builder
      </div>
      <div className="font-jetbrains text-[11px] mb-12 flex gap-6" style={{ color: '#444' }}>
        <span>3+ years</span>
        <span>India</span>
        <span>Team lead (10–15)</span>
        <span style={{ color: 'var(--accent)' }}>● available</span>
      </div>
      <VisitorSelector visitorType={visitorType} onVisitorChange={onVisitorChange} />
      <div className="mt-8 font-jetbrains text-[14px] leading-[1.7] max-w-[580px] min-h-[52px]" style={{ color: '#777' }}>
        <span style={{ color: '#444' }}>// </span>
        {typed}
        <span className="animate-blink" style={{ color: 'var(--accent)' }}>█</span>
      </div>
    </div>
  )
}
