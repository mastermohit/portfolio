'use client'

import { useEffect, useState } from 'react'

const BOOT_LINES = [
  { text: 'Portfolio OS v2.0.26 — initializing...', type: 'accent' },
  { text: '──────────────────────────────────────', type: 'dim' },
  { text: '[  OK  ] Mounting identity kernel...', type: 'white' },
  { text: '[  OK  ] Loading skill registry...', type: 'white' },
  { text: '[  OK  ] Connecting to project layer...', type: 'white' },
  { text: '[  OK  ] Initializing AI context engine...', type: 'white' },
  { text: '[  OK  ] Compiling 3 years of experience...', type: 'white' },
  { text: '[ WARN ] Warning: high ambition detected', type: 'warn' },
  { text: '[  OK  ] Memory layer online...', type: 'white' },
  { text: '[  OK  ] Agent subsystem ready...', type: 'white' },
  { text: '──────────────────────────────────────', type: 'dim' },
  { text: 'System ready. Welcome.', type: 'accent' },
] as const

const typeColor: Record<string, string> = {
  accent: 'var(--accent)',
  dim: '#555',
  white: '#ccc',
  warn: '#ffcc00',
}

interface BootScreenProps {
  onDone: () => void
}

export default function BootScreen({ onDone }: BootScreenProps) {
  const [visibleLines, setVisibleLines] = useState<number>(0)
  const [fading, setFading] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let i = 0
    function next() {
      if (i >= BOOT_LINES.length) {
        setTimeout(() => {
          setFading(true)
          setTimeout(() => {
            setHidden(true)
            onDone()
          }, 600)
        }, 700)
        return
      }
      setVisibleLines(i + 1)
      i++
      setTimeout(next, 80 + Math.random() * 60)
    }
    next()
  }, [onDone])

  if (hidden) return null

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col justify-center items-start"
      style={{
        background: '#000',
        padding: '60px 80px',
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.6s ease',
        pointerEvents: fading ? 'none' : 'all',
      }}
    >
      {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
        <div
          key={i}
          className="font-jetbrains text-[13px] leading-loose"
          style={{ color: typeColor[line.type] }}
        >
          {line.text}
        </div>
      ))}
      {!fading && visibleLines < BOOT_LINES.length && (
        <span
          className="inline-block w-2 h-3.5 ml-1 align-middle animate-blink"
          style={{ background: 'var(--accent)' }}
        />
      )}
    </div>
  )
}
