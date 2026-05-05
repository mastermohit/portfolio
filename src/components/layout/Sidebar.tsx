'use client'

import { useState, useEffect } from 'react'
import { NAV_ITEMS } from '@/lib/constants'
import type { SectionId } from '@/lib/types'

interface SidebarProps {
  active: SectionId
  onNav: (id: SectionId) => void
  dock?: boolean
}

export default function Sidebar({ active, onNav, dock }: SidebarProps) {
  const [time, setTime] = useState(new Date())
  const [collapsed, setCollapsed] = useState(false)

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const fmt = (d: Date) =>
    d.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })

  if (dock) {
    return (
      <div
        className="fixed bottom-0 left-0 right-0 z-[100] flex justify-center pb-5"
        style={{ pointerEvents: 'none' }}
      >
        <div
          className="flex gap-1 rounded-2xl px-3 py-2"
          style={{
            background: 'rgba(13,13,13,0.92)',
            backdropFilter: 'blur(20px)',
            border: '1px solid #222',
            boxShadow: '0 8px 40px rgba(0,0,0,0.8)',
            pointerEvents: 'all',
          }}
        >
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => onNav(item.id)}
              title={item.label}
              className="w-11 h-11 rounded-[10px] border-none cursor-pointer text-lg flex items-center justify-center transition-all font-jetbrains"
              style={{
                background: active === item.id ? 'var(--accent-dim)' : 'transparent',
                color: active === item.id ? 'var(--accent)' : '#555',
              }}
            >
              {item.icon}
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div
      className="flex flex-col h-full overflow-hidden relative transition-all duration-200"
      style={{
        width: collapsed ? 56 : 220,
        minWidth: collapsed ? 56 : 220,
        background: 'var(--bg2)',
        borderRight: '1px solid var(--border)',
      }}
    >
      {/* Logo */}
      <div
        className="flex items-center border-b transition-all"
        style={{
          padding: collapsed ? '20px 0' : '20px 20px 16px',
          borderColor: 'var(--border)',
          justifyContent: collapsed ? 'center' : 'space-between',
        }}
      >
        {!collapsed && (
          <div>
            <div
              className="font-jetbrains text-[11px] tracking-[0.08em]"
              style={{ color: 'var(--accent)' }}
            >
              PORTFOLIO
            </div>
            <div className="font-grotesk text-[17px] font-bold leading-tight" style={{ color: 'var(--text)' }}>
              OS
            </div>
          </div>
        )}
        {collapsed && (
          <div className="font-jetbrains text-[14px]" style={{ color: 'var(--accent)' }}>◈</div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="bg-transparent border-none text-sm leading-none p-1 cursor-pointer"
          style={{ color: '#444' }}
        >
          {collapsed ? '›' : '‹'}
        </button>
      </div>

      {/* Nav items */}
      <nav className="flex-1 py-3 overflow-y-auto">
        {NAV_ITEMS.map(item => {
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNav(item.id)}
              className="w-full flex items-center border-none cursor-pointer transition-all text-left"
              style={{
                padding: collapsed ? '10px 0' : '10px 20px',
                gap: 12,
                background: isActive ? 'var(--accent-dim)' : 'transparent',
                color: isActive ? 'var(--accent)' : '#666',
                borderLeft: isActive ? '2px solid var(--accent)' : '2px solid transparent',
                justifyContent: collapsed ? 'center' : 'flex-start',
              }}
              onMouseEnter={e => {
                if (!isActive) {
                  e.currentTarget.style.background = '#111'
                  e.currentTarget.style.color = '#aaa'
                }
              }}
              onMouseLeave={e => {
                if (!isActive) {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.color = '#666'
                }
              }}
            >
              <span className="font-jetbrains text-base" style={{ minWidth: 16, textAlign: 'center' }}>
                {item.icon}
              </span>
              {!collapsed && (
                <span
                  className="font-grotesk text-[13px]"
                  style={{ fontWeight: isActive ? 500 : 400 }}
                >
                  {item.label}
                </span>
              )}
            </button>
          )
        })}
      </nav>

      {/* Status bar */}
      {!collapsed && (
        <div
          className="font-jetbrains text-[10px] leading-[1.8] border-t"
          style={{
            padding: '12px 20px',
            borderColor: 'var(--border)',
            color: '#444',
          }}
        >
          <div style={{ color: 'var(--accent)' }}>{fmt(time)}</div>
          <div>India · UTC+5:30</div>
          <div className="mt-1 text-[#2a2a2a]">v2.0.26</div>
        </div>
      )}
    </div>
  )
}
