import { useEffect, useRef } from 'react'
import Heading from '../components/Heading'
import { education, experience } from '../data/site'
import { gsap, prefersReducedMotion } from '../hooks/gsap'

/** Scroll-driven timeline: the line draws down the page, each entry slides in and lights up as it is reached. */
export default function ExperienceTimeline() {
  const root = useRef(null)

  useEffect(() => {
    const el = root.current
    if (prefersReducedMotion()) { el.querySelectorAll('.tl-item').forEach((i) => i.classList.add('is-active')); return undefined }
    const ctx = gsap.context(() => {
      el.classList.add('is-anim')
      gsap.utils.toArray('.tl-item', el).forEach((item) => {
        gsap.from(item, { x: 70, opacity: 0, duration: 1, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: item, start: 'top 88%', once: true } })
        gsap.from(item.querySelectorAll('.tl-item__points li, .progression li'), {
          y: 22, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out', clearProps: 'transform,opacity',
          scrollTrigger: { trigger: item, start: 'top 75%', once: true },
        })
        gsap.from(item.querySelector('.tl-item__dot'), { scale: 0, duration: 0.6, ease: 'back.out(3)', scrollTrigger: { trigger: item, start: 'top 80%', once: true } })
        gsap.timeline({ scrollTrigger: { trigger: item, start: 'top 62%', end: 'bottom 62%', toggleClass: { targets: item, className: 'is-active' } } })
      })
    }, el)
    return () => { ctx.revert(); el.classList.remove('is-anim') }
  }, [])

  return (
    <section id="experience" className="section experience" ref={root}>
      <div className="container">
        <p className="eyebrow" data-reveal>Experience</p>
        <Heading>Experience &amp; Leadership</Heading>
        <p className="section__sub" data-reveal>50+ projects released across my career, including approximately 30 website and technical projects managed at Growth99.</p>

        <div className="timeline">
          <span className="timeline__track" aria-hidden="true"><span className="timeline__line" data-progress /></span>

          {experience.map((job) => (
            <article className="tl-item" key={job.company}>
              <span className="tl-item__dot" aria-hidden="true" />
              <header className="tl-item__head">
                <div>
                  <h3 className="tl-item__company">{job.company}</h3>
                  <p className="tl-item__role">{job.role}</p>
                </div>
                <p className="tl-item__period">{job.period}</p>
              </header>
              {job.progression && (
                <ol className="progression" aria-label="Career progression at Growth99">
                  {job.progression.map((p) => <li key={p}>{p}</li>)}
                </ol>
              )}
              <ul className="tl-item__points">
                {job.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </article>
          ))}

          <article className="tl-item tl-item--edu">
            <span className="tl-item__dot tl-item__dot--edu" aria-hidden="true" />
            <header className="tl-item__head">
              <div>
                <p className="eyebrow eyebrow--tight">Education</p>
                <h3 className="tl-item__company tl-item__company--sm">{education.degree}</h3>
                <p className="tl-item__role">{education.school}</p>
              </div>
              <p className="tl-item__period">{education.period}</p>
            </header>
          </article>
        </div>
      </div>
    </section>
  )
}
