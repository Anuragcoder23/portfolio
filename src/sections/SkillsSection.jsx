import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../hooks/gsap'
import Heading from '../components/Heading'
import Marquee from '../components/Marquee'
import { skillGroups } from '../data/site'

export default function SkillsSection() {
  const root = useRef(null)

  // The tickers speed up with scroll velocity, then ease back to cruising speed.
  useEffect(() => {
    if (prefersReducedMotion()) return undefined
    const rate = { v: 1 }
    const st = ScrollTrigger.create({
      trigger: root.current, start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => {
        const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 350, 7)
        if (boost > rate.v) rate.v = boost
        gsap.to(rate, { v: 1, duration: 1.4, ease: 'power2.out', overwrite: true, onUpdate: apply })
        apply()
      },
    })
    function apply() {
      root.current?.querySelectorAll('.marquee__track').forEach((t) => t.getAnimations().forEach((a) => { a.playbackRate = rate.v }))
    }
    return () => st.kill()
  }, [])

  return (
    <section id="skills" className="section skills" ref={root}>
      <div className="container">
        <p className="eyebrow" data-reveal>Skills &amp; Technology</p>
        <Heading>Skills &amp; Technology</Heading>
        <div className="skills__marquees">
          <Marquee items={skillGroups[0].items.concat(skillGroups[1].items)} speed={46} />
          <Marquee items={skillGroups[2].items.concat(skillGroups[3].items)} speed={52} reverse />
        </div>
        <div className="skills__grid" data-stagger>
          {skillGroups.map((g, i) => (
            <article data-tilt className="skillcard" key={g.title}>
              <span className="skillcard__n">0{i + 1}</span>
              <h3>{g.title}</h3>
              <ul>
                {g.items.map((it) => <li className="chip" key={it}>{it}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
