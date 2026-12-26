import { profile } from '@/content'

export function SocialLinks({ withLabels = false }: { withLabels?: boolean }) {
  return (
    <div className="social-links">
      {profile.socials.map(({ name, icon: Icon, url }) => (
        <a key={name} href={url} aria-label={name} title={name}
          target={url.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
          <Icon size={21} aria-hidden="true" /> {withLabels && name}
        </a>
      ))}
    </div>
  )
}

export function Availability() {
  return profile.available && <span className="available">Available for work</span>
}
