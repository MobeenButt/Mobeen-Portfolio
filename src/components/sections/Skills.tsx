import { skillCategories } from '@/content'

export function Skills() {
  return (
    <section className="block-section" id="skills">
      <div className="wrap">
        <h2>Technical Skills</h2>
        <div className="skills-grid">
          {skillCategories.map(group => (
            <article key={group.title} className="panel">
              <h3>{group.title}</h3>
              <ul>
                {group.skills.map(({ name, icon: Icon }) => (
                  <li key={name}><Icon size={20} aria-hidden="true" /> {name}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
