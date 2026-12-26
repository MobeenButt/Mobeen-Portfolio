import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { navItems, profile } from '@/content'
import type { Page } from '@/content/nav'
import { useScrollSpy } from '@/hooks/use-scroll-spy'
import { useTheme } from '@/hooks/use-theme'

const sections = navItems.filter(item => item.id !== 'contact')
const sectionIds = [...sections.map(item => item.id), 'certifications']

export function Header({ page }: { page: Page }) {
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  const section = useScrollSpy(sectionIds)
  const active = page === 'home' ? section : page
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    if (!open) return
    header.current?.querySelector<HTMLAnchorElement>('nav a')?.focus({ preventScroll: true })
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        menu.current?.focus()
      }
    }
    document.addEventListener('focusin', dismiss)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return (
    <header className="topbar" ref={header}>
      <div className="wrap topbar-row">
        <a href="/#home" aria-label={`${profile.name} home`} className="brand" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 68 36" width="65" height="36" fill="currentColor" aria-hidden="true">
            <path d="M1 33V3h7.5l9 14 9-14H34v30h-7.5V15l-9 13.5L8.5 15v18z" />
            <path fillRule="evenodd" d="M38 3h12c7.5 0 11 3.3 11 8 0 3-1.5 5.1-4 6.3 3.6 1.1 5.4 3.6 5.4 7 0 5.6-4.6 8.7-11.6 8.7H38zm7.3 6.2v5.6h4.4c2.6 0 4-1 4-2.8s-1.4-2.8-4-2.8zm0 11.3v6.3h5c3 0 4.6-1.2 4.6-3.2s-1.6-3.1-4.6-3.1z" transform="translate(-2)" />
            <circle cx="65" cy="30" r="3" fill="var(--brand)" />
          </svg>
        </a>
        <nav id="navigation" aria-label="Main" className={open ? 'site-nav open' : 'site-nav'}>
          {sections.map(item => (
            <a key={item.id} href={item.href} onClick={() => setOpen(false)}
              aria-current={active === item.id ? 'location' : undefined}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="topbar-actions">
          <button className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            {theme === 'dark' ? <Sun size={21} /> : <Moon size={21} />}
          </button>
          <a className="btn nav-contact" href="/contact/" aria-current={page === 'contact' ? 'page' : undefined}>
            Let’s Talk <ArrowUpRight size={17} />
          </a>
          <button className="icon-btn mobile-toggle" ref={menu} aria-expanded={open}
            aria-controls="navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
