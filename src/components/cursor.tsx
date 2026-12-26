import { useEffect, useRef } from 'react'
import './cursor.css'

const pointerMedia = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)'

export function Cursor() {
  const cursor = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const pointer = cursor.current!
    const root = document.documentElement
    const media = window.matchMedia(pointerMedia)
    let previous: PointerEvent | undefined
    let resetTimer: number | undefined

    function hide() {
      previous = undefined
      root.classList.remove('custom-pointer')
      pointer.removeAttribute('data-pressed')
      window.clearTimeout(resetTimer)
    }

    function move(event: PointerEvent) {
      const target = event.target
      // Leave text carets, native controls and top-layer dialogs to the browser.
      if (!media.matches || event.pointerType !== 'mouse' || !(target instanceof Element) ||
          target.closest('input,textarea,select,[contenteditable],dialog') || event.clientX >= root.clientWidth) {
        hide()
        return
      }
      const dx = previous ? event.clientX - previous.clientX : 0
      const dy = previous ? event.clientY - previous.clientY : 0
      previous = event

      // Only tilt the artwork. Its tip stays at the native click position.
      const clamp = (n: number) => Math.max(-24, Math.min(24, n * 1.6))
      pointer.style.transform = `translate3d(${event.clientX - 2}px,${event.clientY - 2}px,0)`
      pointer.style.setProperty('--pitch', `${clamp(-dy)}deg`)
      pointer.style.setProperty('--yaw', `${clamp(dx)}deg`)
      pointer.toggleAttribute('data-link', !!target.closest('a,button,[role="button"],[cmdk-item]'))
      root.classList.add('custom-pointer')
      window.clearTimeout(resetTimer)
      resetTimer = window.setTimeout(() => {
        pointer.style.removeProperty('--pitch')
        pointer.style.removeProperty('--yaw')
      }, 75)
    }

    function press() { pointer.setAttribute('data-pressed', '') }
    function release() { pointer.removeAttribute('data-pressed') }

    const controller = new AbortController()
    const options = { signal: controller.signal, passive: true }
    window.addEventListener('pointermove', move, options)
    window.addEventListener('pointerdown', press, options)
    window.addEventListener('pointerup', release, options)
    window.addEventListener('pointercancel', hide, options)
    window.addEventListener('blur', hide, options)
    window.addEventListener('keydown', hide, options)
    document.documentElement.addEventListener('pointerleave', hide, options)
    media.addEventListener('change', hide, options)
    return () => {
      controller.abort()
      hide()
    }
  }, [])

  return (
    <div className="pointer-3d" ref={cursor} aria-hidden="true">
      <img src="/images/brand/pointer.svg" width="28" height="32" alt="" />
    </div>
  )
}
