import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../hooks/gsap'

/** Large section heading with a masked word-by-word reveal. */
export default function Heading({ as: Tag = 'h2', children, className = '' }) {
  const ref = useRef(null)
  const text = String(children)

  useEffect(() => {
    if (prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      gsap.from(ref.current.querySelectorAll('.w > span'), {
        yPercent: 115, duration: 0.95, ease: 'power4.out', stagger: 0.05,
        scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <Tag ref={ref} className={`heading ${className}`} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span className="w" aria-hidden="true" key={i}><span>{w}</span></span>
      ))}
    </Tag>
  )
}
