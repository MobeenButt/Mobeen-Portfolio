import { lazy, Suspense, useEffect, useState } from 'react'
import { Cursor } from '@/components/cursor'
import { Header } from '@/components/Header'
import { About } from '@/components/sections/About'
import { Certifications } from '@/components/sections/Certifications'
import { Contact } from '@/components/sections/Contact'
import { Experience } from '@/components/sections/Experience'
import { Footer } from '@/components/sections/Footer'
import { Hero } from '@/components/sections/Hero'
import { Projects } from '@/components/sections/Projects'
import { Services } from '@/components/sections/Services'
import { Skills } from '@/components/sections/Skills'
import { currentPage } from '@/content/nav'
import { ThemeProvider } from '@/providers/theme-provider'

const CommandPalette = lazy(() => import('@/components/command-palette'))
const page = currentPage()

function Home() {
  useEffect(() => {
    // Honor existing section bookmarks on a fresh load.
    const anchor = window.location.hash.slice(1)
    if (anchor === 'contact') window.location.replace('/contact/')
    else if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects featured />
      <Certifications />
      <Services />
    </>
  )
}

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (!document.querySelector('.project-dialog[open]')) setPaletteOpen(open => !open)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <ThemeProvider>
      <a className="skip-link" href="#main">Skip to content</a>
      <Cursor />
      <Header page={page} />
      <main id="main">
        {page === 'contact' ? <Contact /> : page === 'projects' ? <Projects /> : <Home />}
      </main>
      <Footer page={page} onSearch={() => setPaletteOpen(true)} />
      {paletteOpen && (
        <Suspense fallback={null}>
          <CommandPalette onClose={() => setPaletteOpen(false)} />
        </Suspense>
      )}
    </ThemeProvider>
  )
}
