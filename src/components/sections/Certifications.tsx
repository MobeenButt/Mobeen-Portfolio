import { certifications } from '@/content'

export function Certifications() {
  if (!certifications.length) return null
  return (
    <section id="certifications" className="block-section">
      <div className="wrap split-section">
        <h2>Certifications</h2>
        <div className="credentials">
          {certifications.map(({ title, issuer, date, credentialUrl, icon: Icon }) => (
            <article key={title}>
              {Icon && <Icon size={24} />}
              <div>
                <h3>{credentialUrl && credentialUrl !== '#' ? <a href={credentialUrl}>{title}</a> : title}</h3>
                <p>{issuer} · {date}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
