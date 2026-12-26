import type { NavItem } from './types'

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '/#home' },
  { id: 'projects', label: 'Projects', href: '/projects/' },
  { id: 'about', label: 'About', href: '/#about' },
  { id: 'skills', label: 'Skills', href: '/#skills' },
  { id: 'experience', label: 'Experience', href: '/#experience' },
  { id: 'contact', label: 'Contact', href: '/contact/' },
]

export type Page = 'home' | 'projects' | 'contact'

export function currentPage(): Page {
  const route = window.location.pathname.split('/')[1]
  return route === 'contact' || route === 'projects' ? route : 'home'
}
