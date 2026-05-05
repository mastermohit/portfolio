'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import { DEFAULT_TWEAKS, THEMES } from '@/lib/constants'
import type { Tweaks, Theme } from '@/lib/types'

interface TweaksContextValue {
  tweaks: Tweaks
  setTweak: <K extends keyof Tweaks>(key: K, value: Tweaks[K]) => void
}

const TweaksContext = createContext<TweaksContextValue>({
  tweaks: DEFAULT_TWEAKS,
  setTweak: () => {},
})

function applyTheme(name: Theme) {
  const t = THEMES[name]
  const r = document.documentElement.style
  r.setProperty('--accent', t.accent)
  r.setProperty('--accent2', t.accent2)
  r.setProperty('--accent-dim', t.accentDim)
  r.setProperty('--accent-glow', t.accentGlow)
}

export function TweaksProvider({ children }: { children: React.ReactNode }) {
  const [tweaks, setTweaks] = useState<Tweaks>(DEFAULT_TWEAKS)

  useEffect(() => {
    applyTheme(DEFAULT_TWEAKS.theme)
  }, [])

  function setTweak<K extends keyof Tweaks>(key: K, value: Tweaks[K]) {
    setTweaks(prev => ({ ...prev, [key]: value }))
    if (key === 'theme') {
      applyTheme(value as Theme)
    }
  }

  return (
    <TweaksContext.Provider value={{ tweaks, setTweak }}>
      {children}
    </TweaksContext.Provider>
  )
}

export const useTweaks = () => useContext(TweaksContext)
