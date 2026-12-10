import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../hooks/gsap'

export default function ScrollProgress() {
  const bar = useRef(null)
  useEffect(() => {
    if (prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      gsap.to(bar.current, {
        scaleX: 1, ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.25 },
      })
    })
    return () => ctx.revert()
  }, [])
  return <div className="scroll-progress" aria-hidden="true"><div ref={bar} className="scroll-progress__bar" /></div>
}
