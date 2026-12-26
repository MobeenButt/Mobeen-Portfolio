import { ArrowUpRight } from 'lucide-react'
import { services } from '@/content'

export function Services() {
  return (
    <section id="services" className="block-section" aria-labelledby="services-heading">
      <div className="wrap">
        <h2 id="services-heading">Services</h2>
        <div className="services-grid">
          {services.map(({ id, title, icon: Icon, description, action }) => (
            <article className="panel service-card" key={id}>
              <Icon size={30} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
              <a className="text-link" href={`/contact/?service=${id}`}>
                {action} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
