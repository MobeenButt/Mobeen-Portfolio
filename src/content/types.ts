import type { ComponentType } from 'react'

// The site combines Lucide and react-icons, which have different prop types.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type IconType = ComponentType<any>
export type ThemeMode = 'light' | 'dark'

export interface Social {
  name: string
  url: string
  icon: IconType
}

export interface Profile {
  name: string
  firstName: string
  initials: string
  role: string
  tagline: string
  location: string
  timezone: string
  email: string
  available: boolean
  bio: string[]
  socials: Social[]
}

export interface SkillCategory {
  title: string
  skills: { name: string; icon: IconType }[]
}

export interface ExperienceEntry {
  role: string
  company: string
  period?: string
  description: string
  tech: string[]
}

export interface Project {
  id: string
  title: string
  category: 'AI & ML' | 'Full Stack' | 'Mobile' | 'Systems' | 'Desktop' | 'Frontend' | 'DSA'
  description: string
  details: string[]
  tech: string[]
  /** Omit the source URL for private projects. */
  sourceUrl?: string
  liveUrl?: string
  featured?: boolean
  imageFormat?: 'svg' | 'webp'
}

export interface Certification {
  title: string
  issuer: string
  date: string
  credentialId?: string
  credentialUrl: string
  linkLabel: string
}

export interface Stat {
  label: string
  value: number
  suffix?: string
}

export interface NavItem {
  id: string
  label: string
  href: string
}
