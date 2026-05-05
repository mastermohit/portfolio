'use client'

import { useTweaks } from '@/contexts/TweaksContext'
import type { Theme, Landing, NavStyle } from '@/lib/types'

interface TweaksPanelProps {
  visible: boolean
}

function TweakGroup<T extends string>({
  label,
  options,
  active,
  onSelect,
}: {
  label: string
  options: { value: T; label: string }[]
  active: T
  onSelect: (v: T) => void
}) {
  return (
    <div>
      <div
        className="font-jetbrains text-[10px] uppercase tracking-[0.1em] mb-1"
        style={{ color: 'var(--accent)' }}
      >
        {label}
      </div>
      <div className="flex gap-1.5 flex-wrap">
        {options.map(opt => (
          <button
            key={opt.value}
            onClick={() => onSelect(opt.value)}
            className="font-jetbrains text-[10px] px-2.5 py-1 rounded cursor-pointer transition-all"
            style={{
              border: '1px solid',
              borderColor: active === opt.value ? 'var(--accent)' : 'var(--border2)',
              background: active === opt.value ? 'var(--accent-dim)' : 'var(--bg4)',
              color: active === opt.value ? 'var(--accent)' : 'var(--text-dim)',
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function TweaksPanel({ visible }: TweaksPanelProps) {
  const { tweaks, setTweak } = useTweaks()

  if (!visible) return null

  return (
    <div
      className="fixed bottom-6 right-6 z-[8000] flex flex-col gap-4 rounded-[12px] p-5 w-[260px]"
      style={{
        background: 'var(--bg3)',
        border: '1px solid var(--border2)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
        fontFamily: 'var(--font-jetbrains)',
      }}
    >
      <TweakGroup
        label="Color Theme"
        active={tweaks.theme}
        onSelect={(v: Theme) => setTweak('theme', v)}
        options={[
          { value: 'green', label: 'Green' },
          { value: 'blue', label: 'Blue' },
          { value: 'purple', label: 'Purple' },
          { value: 'amber', label: 'Amber' },
        ]}
      />
      <TweakGroup
        label="Landing Style"
        active={tweaks.landing}
        onSelect={(v: Landing) => setTweak('landing', v)}
        options={[
          { value: 'boot', label: 'Boot Seq' },
          { value: 'ambient', label: 'Ambient' },
          { value: 'dashboard', label: 'Dashboard' },
        ]}
      />
      <TweakGroup
        label="Nav Style"
        active={tweaks.nav}
        onSelect={(v: NavStyle) => setTweak('nav', v)}
        options={[
          { value: 'sidebar', label: 'Sidebar' },
          { value: 'dock', label: 'Dock' },
        ]}
      />
    </div>
  )
}
