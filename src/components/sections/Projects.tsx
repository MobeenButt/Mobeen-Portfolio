import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, LockKeyhole, Search, X } from 'lucide-react'
import { SiGithub, SiGitlab } from 'react-icons/si'
import { projects, type Project } from '@/content'

const featuredProjects = projects.filter(project => project.featured)
const otherProjects = projects.filter(project => !project.featured)
const categories = ['All', ...new Set(projects.map(project => project.category))]

function Cover({ project }: { project: Project }) {
  return (
    <img className="project-cover" width="800" height="450" alt={`${project.title} concept illustration`}
      loading="lazy"
      src={`/images/projects/${project.id}.${project.imageFormat ?? 'svg'}`} />
  )
}

function ProjectCard({ project, onSelect }: { project: Project; onSelect: () => void }) {
  return (
    <article className="project-card panel">
      <div className="cover-frame"><Cover project={project} /></div>
      <div className="card-copy">
        <div className="card-meta">
          {project.category}
          {!project.sourceUrl && <span><LockKeyhole size={12} /> Private</span>}
        </div>
        <h3>
          <button onClick={onSelect} aria-haspopup="dialog">
            {project.title}<ArrowUpRight size={20} />
          </button>
        </h3>
        <p>{project.description}</p>
        <ul className="chips">
          {project.tech.slice(0, 3).map(tech => <li key={tech}>{tech}</li>)}
          {project.tech.length > 3 && <li>+{project.tech.length - 3}</li>}
        </ul>
      </div>
    </article>
  )
}

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  // Close before unmounting so the browser can return focus to the card.
  useLayoutEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])

  return (
    <dialog ref={dialog} className="project-dialog" aria-labelledby="project-title"
      onCancel={onClose} onClick={event => {
        if (event.target === event.currentTarget) onClose()
      }}>
      <div className="dialog-body">
        <div className="dialog-top">
          <span>{project.category} {project.sourceUrl ? ' / Public' : ' / Private project'}</span>
          <button className="icon-btn" onClick={onClose} aria-label="Close details"><X size={21} /></button>
        </div>
        <Cover project={project} />
        <div className="dialog-content">
          <h2 id="project-title">{project.title}</h2>
          <p>{project.description}</p>
          <h3>How it works</h3>
          <ul className="details-list">
            {project.details.map(detail => <li key={detail}>{detail}</li>)}
          </ul>
          <h3>Technology stack</h3>
          <ul className="chips">{project.tech.map(tech => <li key={tech}>{tech}</li>)}</ul>
          <div className="actions">
            {project.liveUrl && (
              <a className="btn primary" href={project.liveUrl} target="_blank" rel="noreferrer">
                Live Demo <ArrowUpRight size={17} />
              </a>
            )}
            {project.sourceUrl ? (
              <a className="btn secondary" href={project.sourceUrl} target="_blank" rel="noreferrer">
                {project.sourceUrl.startsWith('https://gitlab.com/') ? <SiGitlab size={18} /> : <SiGithub size={18} />}
                View Source
              </a>
            ) : (
              <a className="btn secondary" href={`/contact/?project=${project.id}`}>
                Ask about this project <ArrowRight size={17} />
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>
  )
}

export function Projects({ featured = false }: { featured?: boolean }) {
  const [selected, setSelected] = useState<Project | null>(null)
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()
  // The full gallery leads with the work that isn't already on the home page.
  const visible = featured ? featuredProjects : [...otherProjects, ...featuredProjects].filter(project => {
    if (category !== 'All' && project.category !== category) return false
    return [project.title, project.category, project.description, ...project.details, ...project.tech]
      .join(' ').toLowerCase().includes(query)
  })

  return (
    <section id="projects" className={featured ? 'featured block-section' : 'page project-page'}>
      <div className="wrap">
        {featured ? (
          <div className="section-title">
            <h2>Featured Projects</h2>
            <a href="/projects/" className="text-link">View all projects <ArrowRight size={18} /></a>
          </div>
        ) : (
          <>
            <h1>All Projects<span>.</span></h1>
            <div className="tools">
              <div className="filters" role="group" aria-label="Project category">
                {categories.map(name => (
                  <button key={name} aria-pressed={name === category} onClick={() => setCategory(name)}>{name}</button>
                ))}
              </div>
              <label className="search">
                <Search size={18} />
                <input type="search" placeholder="Search projects or tools" aria-label="Search projects or tools"
                  value={search} onChange={event => setSearch(event.target.value)} />
              </label>
            </div>
            <p className="sr-only" role="status">{visible.length} projects</p>
          </>
        )}
        {visible.length > 0 && (
          <div className="project-grid">
            {visible.map(project => (
              <ProjectCard key={project.id} project={project} onSelect={() => setSelected(project)} />
            ))}
          </div>
        )}
        {!visible.length && (
          <div className="empty panel">
            <p>No projects match this search.</p>
            <button className="text-link" onClick={() => { setCategory('All'); setSearch('') }}>Clear filters</button>
          </div>
        )}
        {featured && (
          <div className="gallery-link">
            <a href="/projects/" className="btn secondary">Explore more projects <ArrowRight size={17} /></a>
          </div>
        )}
      </div>
      {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
