import { ArrowDown, Mail, MapPin } from 'lucide-react'
import { SiDotnet, SiReact, SiTypescript } from 'react-icons/si'
import { profile } from '@/content'
import { Availability, SocialLinks } from '../social-links'

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="name">
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <Availability />
          <h1 id="name">{profile.name}<span>.</span></h1>
          <p className="role">{profile.role}</p>
          <p className="tagline">{profile.tagline}</p>
          <div className="actions">
            <a className="btn primary" href="#projects">View Projects <ArrowDown size={18} /></a>
            <a className="btn secondary" href="/contact/"><Mail size={18} /> Get in Touch</a>
          </div>
          <div className="hero-links">
            <SocialLinks />
            <span className="location"><MapPin size={16} /> {profile.location}</span>
          </div>
        </div>
        <div className="hero-portrait">
          <img src="/images/profile/mobeen-butt.webp" width="1100" height="1100"
            alt={`Portrait of ${profile.name}`} fetchPriority="high" />
          <div className="portrait-icons" aria-hidden="true">
            <span className="orbit-react"><SiReact /></span>
            <span className="orbit-dotnet"><SiDotnet /></span>
            <span className="orbit-ts"><SiTypescript /></span>
          </div>
        </div>
      </div>
    </section>
  )
}
