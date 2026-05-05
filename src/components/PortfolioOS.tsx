'use client'

import { useState, useEffect, useCallback } from 'react'
import { TweaksProvider, useTweaks } from '@/contexts/TweaksContext'
import BootScreen from '@/components/ui/BootScreen'
import TweaksPanel from '@/components/ui/TweaksPanel'
import TopBar from '@/components/layout/TopBar'
import Sidebar from '@/components/layout/Sidebar'
import CommandPalette from '@/components/layout/CommandPalette'
import HomeSection from '@/components/sections/HomeSection'
import AboutSection from '@/components/sections/AboutSection'
import SkillsSection from '@/components/sections/SkillsSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import TimelineSection from '@/components/sections/TimelineSection'
import AIChatSection from '@/components/sections/AIChatSection'
import IdeasSection from '@/components/sections/IdeasSection'
import AgentsSection from '@/components/sections/AgentsSection'
import MemorySection from '@/components/sections/MemorySection'
import ContactSection from '@/components/sections/ContactSection'
import type { SectionId, VisitorType } from '@/lib/types'

function PortfolioApp() {
  const { tweaks } = useTweaks()
  const [section, setSection] = useState<SectionId>('home')
  const [visitorType, setVisitorType] = useState<VisitorType>('recruiter')
  const [cmdOpen, setCmdOpen] = useState(false)
  const [tweaksOpen, setTweaksOpen] = useState(false)
  const [bootDone, setBootDone] = useState(tweaks.landing !== 'boot')

  // Restore last section from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('portfolio_section') as SectionId | null
      if (saved) setSection(saved)
    } catch {}
  }, [])

  // Sync boot state when landing style changes
  useEffect(() => {
    setBootDone(tweaks.landing !== 'boot')
  }, [tweaks.landing])

  const navTo = useCallback((id: SectionId) => {
    setSection(id)
    try { localStorage.setItem('portfolio_section', id) } catch {}
    setCmdOpen(false)
  }, [])

  // Global keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setCmdOpen(o => !o)
      }
      if (e.key === 'Escape') {
        setCmdOpen(false)
        setTweaksOpen(false)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const isDock = tweaks.nav === 'dock'

  const sectionMap: Record<SectionId, React.ReactNode> = {
    home:     <HomeSection landing={tweaks.landing} visitorType={visitorType} onVisitorChange={setVisitorType} bootDone={bootDone} />,
    about:    <AboutSection />,
    skills:   <SkillsSection />,
    projects: <ProjectsSection />,
    timeline: <TimelineSection />,
    chat:     <AIChatSection />,
    ideas:    <IdeasSection />,
    agents:   <AgentsSection />,
    memory:   <MemorySection />,
    contact:  <ContactSection />,
  }

  return (
    <div className="flex h-screen overflow-hidden flex-col" style={{ background: 'var(--bg)' }}>
      {/* Boot animation (only during 'boot' landing) */}
      {tweaks.landing === 'boot' && !bootDone && (
        <BootScreen onDone={() => setBootDone(true)} />
      )}

      {/* Top status bar */}
      <TopBar
        section={section}
        visitorType={visitorType}
        onCmdOpen={() => setCmdOpen(true)}
        onTweaksToggle={() => setTweaksOpen(o => !o)}
      />

      {/* Main layout */}
      <div className="flex flex-1 overflow-hidden">
        {!isDock && (
          <Sidebar active={section} onNav={navTo} />
        )}
        <div
          className="flex-1 overflow-hidden relative"
          style={{ paddingBottom: isDock ? 80 : 0 }}
        >
          {sectionMap[section]}
        </div>
      </div>

      {/* Dock nav (bottom) */}
      {isDock && <Sidebar active={section} onNav={navTo} dock />}

      {/* Command palette overlay */}
      {cmdOpen && (
        <CommandPalette
          active={section}
          onNav={navTo}
          onClose={() => setCmdOpen(false)}
        />
      )}

      {/* Tweaks / settings panel */}
      <TweaksPanel visible={tweaksOpen} />
    </div>
  )
}

export default function PortfolioOS() {
  return (
    <TweaksProvider>
      <PortfolioApp />
    </TweaksProvider>
  )
}
