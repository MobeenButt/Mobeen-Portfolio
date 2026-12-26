import { ArrowUpRight } from 'lucide-react'
import { profile } from '@/content'

export function About() {
  return (
    <section id="about" className="block-section">
      <div className="wrap split-section">
        <h2>About Me</h2>
        <div className="bio">
          {profile.bio.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <a className="text-link" href="/contact/">Get in touch <ArrowUpRight size={18} /></a>
        </div>
      </div>
    </section>
  )
}
