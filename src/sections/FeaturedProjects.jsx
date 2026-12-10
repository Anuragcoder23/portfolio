import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Heading from '../components/Heading'
import FilterBar from '../components/FilterBar'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'
import { gsap, prefersReducedMotion } from '../hooks/gsap'

/**
 * Apple-style showcase. Desktop: the stage pins and the project track travels sideways as you scroll,
 * with the screenshots drifting inside their frames. Mobile / reduced motion: a swipeable snap carousel.
 */
export default function FeaturedProjects() {
  const [active, setActive] = useState('All')
  const stage = useRef(null)
  const track = useRef(null)
  const visible = projects.filter((p) => p.featured && (active === 'All' || p.tags.includes(active)))

  useEffect(() => {
    if (prefersReducedMotion() || !visible.length) return undefined
    const mm = gsap.matchMedia()
    mm.add('(min-width: 961px)', () => {
      const el = stage.current
      const tr = track.current
      el.classList.add('is-pinned')
      const dist = () => Math.max(tr.scrollWidth - window.innerWidth, 240)
      // Tall wrapper + sticky stage (CSS). GSAP only scrubs progress, so layout never depends on pin spacing.
      const setHeight = () => { el.style.height = `${window.innerHeight + dist()}px` }
      setHeight()
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.7, invalidateOnRefresh: true, onRefreshInit: setHeight },
      })
      tl.to(tr, { x: () => -dist() }, 0)
        .fromTo(tr.querySelectorAll('.pcard__zoom img'), { xPercent: -5 }, { xPercent: 5 }, 0)
        .fromTo(el.querySelector('.showcase__bar i'), { scaleX: 0 }, { scaleX: 1 }, 0)
      return () => { el.classList.remove('is-pinned'); el.style.height = '' }
    })
    return () => mm.revert()
  }, [active, visible.length])

  return (
    <section id="work" className="section work showcase">
      <div className="container">
        <p className="eyebrow" data-reveal>Featured Projects</p>
        <Heading>Selected Work</Heading>
        <p className="section__sub section__sub--lg" data-reveal>Digital Experiences. Managed from Concept to Launch.</p>
        <p className="section__note" data-reveal>Six featured projects from 50+ released across my career. My role is described only where it is confirmed.</p>
        <FilterBar active={active} onChange={setActive} />
      </div>

      <div className="showcase__stage" ref={stage}>
        <div className="stick">
        {visible.length ? (
          <div className="showcase__track" ref={track} key={active} tabIndex={0} aria-label="Featured projects, scroll sideways">
            {visible.map((p) => (
              <div className="showcase__item" key={p.id}><ProjectCard project={p} index={0} /></div>
            ))}
          </div>
        ) : (
          <div className="container"><p className="empty">No projects in this category yet. New projects are added in <code>src/data/projects.js</code>.</p></div>
        )}
        <div className="container showcase__hint" aria-hidden="true">
          <span className="showcase__bar"><i /></span>
          <span>Scroll to explore</span>
        </div>
        </div>
      </div>

      <div className="container">
        <div className="work__more" data-reveal>
          <a className="btn btn--primary" href="#/projects">View All Projects <ArrowRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}
