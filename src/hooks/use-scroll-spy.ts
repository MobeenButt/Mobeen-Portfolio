import { useEffect, useState } from 'react'

/** Highlight the section just below the sticky navigation. */
export function useScrollSpy(ids: string[]): string {
  const [active, setActive] = useState(ids[0] ?? '')

  useEffect(() => {
    const sections = ids
      .map(id => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
    if (!sections.length) return

    let frame = 0
    function update() {
      frame = 0
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      // The last section can be shorter than the available viewport.
      const current = atEnd
        ? sections.at(-1)
        : sections.findLast(section => section.getBoundingClientRect().top <= 110)
      setActive(current?.id ?? sections[0].id)
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [ids])

  return active
}
