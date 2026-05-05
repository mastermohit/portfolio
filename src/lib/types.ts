export type Theme = 'green' | 'blue' | 'purple' | 'amber'
export type Landing = 'boot' | 'ambient' | 'dashboard'
export type NavStyle = 'sidebar' | 'dock'
export type SectionId = 'home' | 'about' | 'skills' | 'projects' | 'timeline' | 'chat' | 'ideas' | 'agents' | 'memory' | 'contact'
export type VisitorType = 'recruiter' | 'developer' | 'founder'

export interface Tweaks {
  theme: Theme
  landing: Landing
  nav: NavStyle
}

export interface NavItem {
  id: SectionId
  icon: string
  label: string
}
