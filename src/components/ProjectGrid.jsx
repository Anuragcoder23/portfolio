import { useEffect, useMemo, useRef, useState } from 'react'
import { filters, projects } from '../data/projects'
import { gsap, prefersReducedMotion } from '../hooks/gsap'
import ProjectCard from './ProjectCard'

/** Filterable project grid shared by the homepage and the gallery page. */
export default function ProjectGrid({ onlyFeatured = false }) {
  const [active, setActive] = useState('All')
  const grid = useRef(null)
  const source = useMemo(() => projects.filter((p) => !onlyFeatured || p.featured), [onlyFeatured])
  const visible = source.filter((p) => active === 'All' || p.tags.includes(active))

  // Card animations live here so they re-run cleanly whenever the filter changes.
  useEffect(() => {
    if (prefersReducedMotion() || !grid.current) return undefined
    const ctx = gsap.context(() => {
      grid.current.querySelectorAll('.pcard').forEach((card) => {
        const trigger = { trigger: card, start: 'top 88%', once: true }
        gsap.fromTo(card.querySelector('.pcard__mask'),
          { clipPath: 'inset(0% 0% 100% 0% round 18px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 18px)', duration: 1.1, ease: 'power4.inOut', scrollTrigger: trigger })
        gsap.from(card.querySelector('.pcard__body'),
          { y: 32, opacity: 0, duration: 0.8, delay: 0.15, ease: 'power3.out', scrollTrigger: trigger })
        gsap.fromTo(card.querySelector('.pcard__mask img'), { yPercent: -6 },
          { yPercent: 6, ease: 'none', scrollTrigger: { trigger: card.querySelector('.pcard__mask'), start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    }, grid)
    return () => ctx.revert()
  }, [active, visible.length])

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by category">
        {filters.map((f) => (
          <button key={f} className={`chip chip--btn ${active === f ? 'is-on' : ''}`} onClick={() => setActive(f)} aria-pressed={active === f}>{f}</button>
        ))}
      </div>
      {visible.length ? (
        <div className="pgrid" ref={grid} key={active}>
          {visible.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>
      ) : (
        <p className="empty">No projects in this category yet. New projects are added in <code>src/data/projects.js</code>.</p>
      )}
    </>
  )
}
