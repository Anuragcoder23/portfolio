import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../hooks/gsap'

/** Soft trailing ring + dot for mouse users only. The native cursor stays visible. */
export default function Cursor() {
  const ring = useRef(null)
  const dot = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia('(hover:hover) and (pointer:fine)').matches) return undefined
    gsap.set([ring.current, dot.current], { xPercent: -50, yPercent: -50 })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' })
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.12 })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.12 })
    const move = (e) => {
      document.documentElement.classList.add('has-cursor')
      rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY)
      const t = e.target
      const interactive = t.closest?.('a,button,[data-tilt]')
      ring.current.classList.toggle('is-active', !!interactive)
      ring.current.classList.toggle('is-view', !!t.closest?.('.pcard__media'))
    }
    const leave = () => document.documentElement.classList.remove('has-cursor')
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])

  return (
    <>
      <div className="cursor-ring" ref={ring} aria-hidden="true"><span>View</span></div>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
    </>
  )
}
