'use client'

import { useState } from 'react'
import SectionHeader from '@/components/ui/SectionHeader'

const CONTACTS = [
  { label: 'Email',      value: 'mohit@portfolioos.dev',      icon: '◎', action: 'copy' as const },
  { label: 'GitHub',     value: 'github.com/mohit',           icon: '◈', action: 'open' as const },
  { label: 'LinkedIn',   value: 'linkedin.com/in/mohit',      icon: '◇', action: 'open' as const },
  { label: 'Twitter / X', value: '@mohit_dev',                icon: '◉', action: 'copy' as const },
]

const STATUS_ROWS = [
  { label: 'Availability', val: 'Open to the right opportunity', color: 'var(--accent)' },
  { label: 'Location',     val: 'India · Remote preferred',       color: 'var(--text-dim)' },
  { label: 'Timezone',     val: 'IST (UTC+5:30)',                  color: 'var(--text-dim)' },
  { label: 'Interested in', val: 'AI systems · SaaS · Architect roles', color: 'var(--text-dim)' },
]

export default function ContactSection() {
  const [copied, setCopied] = useState('')

  const handleClick = (contact: typeof CONTACTS[0]) => {
    if (contact.action === 'copy') {
      navigator.clipboard.writeText(contact.value).catch(() => {})
      setCopied(contact.label)
      setTimeout(() => setCopied(''), 2000)
    } else {
      const url = contact.value.startsWith('http') ? contact.value : `https://${contact.value}`
      window.open(url, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <div className="h-full overflow-y-auto" style={{ padding: '48px 60px' }}>
      <SectionHeader label="CONTACT" title="Let&apos;s Connect" />
      <p className="font-grotesk text-[15px] leading-[1.7] mb-12 max-w-[500px]" style={{ color: '#555' }}>
        Building something interesting? Need a systems architect who can also ship? Let&apos;s talk.
      </p>

      {/* Contact cards */}
      <div className="flex flex-col gap-2.5 max-w-[500px] mb-12">
        {CONTACTS.map(c => (
          <div
            key={c.label}
            onClick={() => handleClick(c)}
            className="rounded-[10px] cursor-pointer flex items-center gap-4 transition-colors duration-150"
            style={{ background: 'var(--bg3)', border: '1px solid var(--border)', padding: '18px 24px' }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border2)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
          >
            <div className="font-jetbrains text-[18px] w-6" style={{ color: 'var(--accent)' }}>{c.icon}</div>
            <div className="flex-1">
              <div className="font-jetbrains text-[9px] uppercase tracking-[0.08em] mb-0.5" style={{ color: '#444' }}>
                {c.label}
              </div>
              <div className="font-jetbrains text-[13px]" style={{ color: '#888' }}>{c.value}</div>
            </div>
            <div
              className="font-jetbrains text-[10px] transition-colors duration-200"
              style={{ color: copied === c.label ? 'var(--accent)' : '#333' }}
            >
              {copied === c.label ? 'copied ✓' : c.action === 'copy' ? 'click to copy' : 'open link'}
            </div>
          </div>
        ))}
      </div>

      {/* Status panel */}
      <div
        className="rounded-[10px] max-w-[500px]"
        style={{ background: 'var(--bg3)', border: '1px solid var(--border)', padding: '24px 28px' }}
      >
        <div className="font-jetbrains text-[10px] uppercase tracking-[0.08em] mb-4" style={{ color: '#444' }}>
          CURRENT STATUS
        </div>
        <div className="flex flex-col gap-3">
          {STATUS_ROWS.map(row => (
            <div key={row.label} className="flex gap-4 items-baseline">
              <div className="font-jetbrains text-[10px] min-w-[110px]" style={{ color: '#444' }}>
                {row.label}
              </div>
              <div className="font-grotesk text-[13px]" style={{ color: row.color }}>
                {row.val}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
