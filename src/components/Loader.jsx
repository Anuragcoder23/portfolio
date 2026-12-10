import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../hooks/gsap'

/** Short branded intro: monogram, percentage count, drawing line, then a curtain lift. */
export default function Loader({ onDone }) {
  const root = useRef(null)
  const pct = useRef(null)
  useEffect(() => {
    if (prefersReducedMotion()) { onDone(); return undefined }
    const ctx = gsap.context(() => {
      const n = { v: 0 }
      const tl = gsap.timeline({ onComplete: onDone })
      tl.from('.loader__mark span', { yPercent: 115, duration: 0.55, ease: 'power4.out', stagger: 0.08 })
        .to(n, { v: 100, duration: 1.1, ease: 'power2.inOut', onUpdate: () => { if (pct.current) pct.current.textContent = String(Math.round(n.v)).padStart(3, '0') } }, 0.1)
        .fromTo('.loader__line', { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }, 0.1)
        .from('.loader__sub', { opacity: 0, y: 8, duration: 0.4 }, 0.4)
        .to('.loader__inner', { opacity: 0, y: -14, duration: 0.3 }, '+=0.1')
        .to(root.current, { yPercent: -100, duration: 0.75, ease: 'power4.inOut' })
    }, root)
    return () => ctx.revert()
  }, [onDone])

  return (
    <div className="loader" ref={root} aria-hidden="true">
      <div className="loader__inner">
        <div className="loader__mark"><span>A</span><span>K</span></div>
        <div className="loader__line" />
        <div className="loader__meta"><span className="loader__sub">Anurag Kumar · Portfolio</span><span className="loader__pct" ref={pct}>000</span></div>
      </div>
    </div>
  )
}
