import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../hooks/gsap'
import { stats } from '../data/site'

const detail = [
  'Released across my career.',
  'Approximately, across Development, Design, QA, SEO and Operations.',
  'Built for automated website auditing.',
]

/** Pinned scene: giant figures scale in, count up and hand over to the next one. */
export default function NumbersScene() {
  const root = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return undefined
    const el = root.current
    const ctx = gsap.context(() => {
      el.classList.add('is-anim')
      const items = gsap.utils.toArray('.nscene__item', el)
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.5 },
      })
      items.forEach((item, i) => {
        const n = { v: 0 }
        const out = item.querySelector('.n')
        tl.fromTo(item, { opacity: 0, scale: 0.6, filter: 'blur(14px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1, ease: 'power2.out' })
          .to(n, { v: stats[i].value, duration: 1, ease: 'none', onUpdate: () => { out.textContent = Math.round(n.v) } }, '<')
        if (i < items.length - 1) {
          tl.to(item, { opacity: 0, scale: 1.4, filter: 'blur(14px)', duration: 1, ease: 'power2.in' }, '+=0.35')
        } else {
          tl.to({}, { duration: 0.5 })
        }
      })
      tl.fromTo('.nscene__bar i', { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: tl.duration() }, 0)
    }, el)
    return () => { ctx.revert(); el.classList.remove('is-anim') }
  }, [])

  return (
    <section className="nscene" ref={root} aria-label="By the numbers">
      <div className="stick"><div className="container">
        <p className="eyebrow eyebrow--light">By the numbers</p>
        <ul className="nscene__list">
          {stats.map((s, i) => (
            <li className="nscene__item" key={s.label}>
              <span className="nscene__num"><span className="n">{s.value}</span><span className="suf">{s.suffix}</span></span>
              <span className="nscene__label">{s.label}</span>
              <span className="nscene__sub">{detail[i]}</span>
            </li>
          ))}
        </ul>
        <span className="nscene__bar" aria-hidden="true"><i /></span>
      </div></div>
    </section>
  )
}
