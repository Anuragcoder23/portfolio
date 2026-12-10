import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../hooks/gsap'

const TEXT = 'Digital experiences, managed from concept to launch. Teams coordinated. Quality assured. Workflows automated with AI.'
const ACCENT = new Set(['concept', 'launch.', 'AI.'])

/** Pinned scene: each word lights up as you scroll (Apple-style text reveal). */
export default function Statement() {
  const root = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return undefined
    const el = root.current
    const ctx = gsap.context(() => {
      el.classList.add('is-anim')
      gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
      }).to(el.querySelectorAll('.word'), { opacity: 1, ease: 'none', stagger: 0.12, duration: 0.4 })
    }, el)
    return () => { ctx.revert(); el.classList.remove('is-anim') }
  }, [])

  return (
    <section className="statement" ref={root} aria-label="Summary">
      <div className="stick"><div className="container">
        <p className="eyebrow">What I do</p>
        <p className="statement__text" aria-label={TEXT}>
          {TEXT.split(' ').map((w, i) => (
            <span className={`word ${ACCENT.has(w) ? 'word--accent' : ''}`} aria-hidden="true" key={i}>{w}</span>
          ))}
        </p>
      </div></div>
    </section>
  )
}
