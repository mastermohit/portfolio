'use client'

import { useState } from 'react'
import { NAV_ITEMS } from '@/lib/constants'
import type { SectionId } from '@/lib/types'

interface CommandPaletteProps {
  active: SectionId
  onNav: (id: SectionId) => void
  onClose: () => void
}

export default function CommandPalette({ active, onNav, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('')

  const filtered = query
    ? NAV_ITEMS.filter(n => n.label.toLowerCase().includes(query.toLowerCase()))
    : NAV_ITEMS

  return (
    <div
      className="fixed inset-0 z-[9000] flex items-start justify-center"
      style={{
        paddingTop: '18vh',
        background: 'rgba(0,0,0,0.7)',
        backdropFilter: 'blur(4px)',
      }}
      onClick={onClose}
    >
      <div
        className="w-[480px] overflow-hidden rounded-[14px]"
        style={{
          background: 'var(--bg3)',
          border: '1px solid var(--border2)',
          boxShadow: '0 24px 80px rgba(0,0,0,0.9)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Input row */}
        <div
          className="flex items-center gap-3 px-[18px] py-3.5 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <span className="font-jetbrains text-sm text-[#444]">⌘</span>
          <input
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Navigate to..."
            className="flex-1 bg-transparent border-none outline-none font-grotesk text-[15px]"
            style={{ color: 'var(--text)' }}
          />
          <kbd
            className="font-jetbrains text-[10px] rounded px-1.5 py-0.5"
            style={{ color: '#333', border: '1px solid #333' }}
          >
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto">
          {filtered.map(item => (
            <div
              key={item.id}
              onClick={() => onNav(item.id)}
              className="flex items-center gap-3.5 px-[18px] py-3 cursor-pointer transition-colors"
              style={{
                background: active === item.id ? 'var(--accent-dim)' : 'transparent',
              }}
              onMouseEnter={e => {
                if (active !== item.id)
                  e.currentTarget.style.background = 'var(--bg4)'
              }}
              onMouseLeave={e => {
                if (active !== item.id)
                  e.currentTarget.style.background = 'transparent'
              }}
            >
              <span
                className="font-jetbrains text-sm w-5"
                style={{ color: active === item.id ? 'var(--accent)' : '#555' }}
              >
                {item.icon}
              </span>
              <span
                className="font-grotesk text-sm"
                style={{ color: active === item.id ? 'var(--accent)' : 'var(--text)' }}
              >
                {item.label}
              </span>
              {active === item.id && (
                <span className="ml-auto font-jetbrains text-[9px]" style={{ color: 'var(--accent)' }}>
                  current
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div
          className="flex gap-4 px-[18px] py-2.5 border-t font-jetbrains text-[10px] text-[#333]"
          style={{ borderColor: 'var(--border)' }}
        >
          <span>↵ navigate</span>
          <span>ESC close</span>
        </div>
      </div>
    </div>
  )
}
