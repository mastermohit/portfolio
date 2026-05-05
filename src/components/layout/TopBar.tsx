'use client'

import type { SectionId, VisitorType } from '@/lib/types'

interface TopBarProps {
  section: SectionId
  visitorType: VisitorType
  onCmdOpen: () => void
  onTweaksToggle: () => void
}

export default function TopBar({ section, visitorType, onCmdOpen, onTweaksToggle }: TopBarProps) {
  return (
    <div
      className="flex items-center justify-between flex-shrink-0 z-50 px-5"
      style={{
        height: 36,
        background: 'var(--bg2)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      {/* Left: traffic lights + title */}
      <div className="flex items-center gap-5">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="font-jetbrains text-[11px] text-[#444]">
          portfolio-os —{' '}
          <span style={{ color: 'var(--accent)' }}>mohit</span>
        </div>
      </div>

      {/* Right: controls */}
      <div className="flex items-center gap-5">
        <button
          onClick={onCmdOpen}
          className="flex items-center gap-2 font-jetbrains text-[10px] text-[#444] cursor-pointer rounded-[5px] px-2.5 py-0.5"
          style={{
            background: 'var(--bg3)',
            border: '1px solid var(--border)',
          }}
        >
          <span>⌘K</span>
          <span className="text-[#333]">navigate</span>
        </button>
        <div className="font-jetbrains text-[10px] text-[#333]">
          visitor: <span className="text-[#555]">{visitorType}</span>
        </div>
        <button
          onClick={onTweaksToggle}
          className="font-jetbrains text-[10px] cursor-pointer rounded px-2 py-0.5 transition-colors"
          style={{
            background: 'var(--bg3)',
            border: '1px solid var(--border)',
            color: 'var(--text-dim)',
          }}
          title="Theme settings"
        >
          ⚙
        </button>
      </div>
    </div>
  )
}
