import { ArrowUpRight, Award } from 'lucide-react'
import { certifications } from '@/content'

export function Certifications() {
  return (
    <section id="certifications" className="block-section">
      <div className="wrap split-section">
        <h2>Certifications</h2>
        <div className="credentials">
          {certifications.map(({ title, issuer, date, credentialUrl, linkLabel }) => (
            <article key={title}>
              <Award aria-hidden="true" size={28} />
              <div>
                <h3>{title}</h3>
                <p>{issuer} · {date}</p>
                <a href={credentialUrl} target="_blank" rel="noreferrer" className="text-link"
                  aria-label={`${linkLabel} — ${title}`}>
                  {linkLabel} <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
