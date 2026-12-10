import { useEffect } from 'react'
import { gsap, prefersReducedMotion } from './gsap'

/**
 * Pointer interactions via event delegation (works for elements rendered later):
 *  [data-tilt]  3D tilt + moving spotlight (--mx/--my/--rx/--ry)
 *  .btn         magnetic pull towards the pointer
 * Mouse-only; disabled for touch and reduced motion.
 */
export function useInteractions() {
  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia('(hover:hover) and (pointer:fine)').matches) return undefined
    let tilt = null
    let btn = null
    const setters = new WeakMap()
    const magnet = (el) => {
      if (!setters.has(el)) setters.set(el, [gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' }), gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' })])
      return setters.get(el)
    }
    const resetTilt = (el) => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg') }

    const onMove = (e) => {
      const t = e.target.closest?.('[data-tilt]') || null
      if (tilt && tilt !== t) resetTilt(tilt)
      tilt = t
      if (t) {
        const r = t.getBoundingClientRect()
        const x = e.clientX - r.left, y = e.clientY - r.top
        t.style.setProperty('--mx', `${x}px`); t.style.setProperty('--my', `${y}px`)
        t.style.setProperty('--ry', `${(x / r.width - 0.5) * 9}deg`)
        t.style.setProperty('--rx', `${(0.5 - y / r.height) * 9}deg`)
      }
      const b = e.target.closest?.('.btn') || null
      if (btn && btn !== b) { const [sx, sy] = magnet(btn); sx(0); sy(0) }
      btn = b
      if (b) {
        const r = b.getBoundingClientRect()
        const [sx, sy] = magnet(b)
        sx((e.clientX - r.left - r.width / 2) * 0.22); sy((e.clientY - r.top - r.height / 2) * 0.32)
      }
    }
    const onLeave = () => {
      if (tilt) resetTilt(tilt)
      if (btn) { const [sx, sy] = magnet(btn); sx(0); sy(0) }
      tilt = btn = null
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])
}
