import { ArrowUp, ArrowUpRight, Search } from 'lucide-react'
import { profile } from '@/content'
import type { Page } from '@/content/nav'
import { SocialLinks } from '../social-links'

export function Footer({ page, onSearch }: { page: Page; onSearch: () => void }) {
  return (
    <footer>
      {page !== 'contact' && (
        <div className="outro">
          <div className="wrap">
            <h2>Have a project in mind?</h2>
            <a href="/contact/" className="btn primary">Let’s Talk <ArrowUpRight size={18} /></a>
          </div>
        </div>
      )}
      <div className="wrap footer-row">
        <small>© {new Date().getFullYear()} {profile.name}</small>
        <SocialLinks />
        <div>
          <button className="quick-nav" onClick={onSearch} aria-label="Quick navigation">
            <Search size={16} /> <kbd>Ctrl K</kbd>
          </button>
          <a href="#top" aria-label="Back to top" className="icon-btn"><ArrowUp size={19} /></a>
        </div>
      </div>
    </footer>
  )
}
