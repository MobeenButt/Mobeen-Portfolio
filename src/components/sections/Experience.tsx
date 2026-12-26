import { experience } from '@/content'

export function Experience() {
  return (
    <section id="experience" className="block-section">
      <div className="wrap split-section">
        <h2>Experience</h2>
        <div className="timeline">
          {experience.map(entry => (
            <article key={entry.company}>
              <h3>{entry.role}</h3>
              <div className="entry-meta">
                <span>{entry.company}</span>
                <span>{entry.period}</span>
              </div>
              <p>{entry.description}</p>
              <ul className="chips">
                {entry.tech.map(tech => <li key={tech}>{tech}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
