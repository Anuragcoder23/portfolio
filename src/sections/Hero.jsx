import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { gsap, prefersReducedMotion } from '../hooks/gsap'
import Counter from '../components/Counter'
import ParticleField from '../components/ParticleField'
import Marquee from '../components/Marquee'
import { stats } from '../data/site'

const HEADLINE = 'Turning Complex Ideas Into Well-Managed Digital Experiences.'
const ACCENT = new Set(['Well-Managed'])
const TICKER = ['PMO', 'Technical Project Management', 'AI & Automation', 'Custom Claude Skills', 'MCP Integrations', 'Delivery Leadership', 'Process Automation', 'Client Reporting']

export default function Hero({ ready }) {
  const root = useRef(null)

  // Intro timeline
  useEffect(() => {
    if (!ready || prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('.hero__eyebrow', { opacity: 0, y: 16, duration: 0.6 })
        .from('.hero__word > span', { yPercent: 115, opacity: 0, filter: 'blur(12px)', rotate: 4, duration: 1.05, stagger: 0.08, ease: 'power4.out' }, '-=0.3')
        .from('.hero__lead', { opacity: 0, y: 24, duration: 0.8, stagger: 0.12 }, '-=0.55')
        .from('.hero__cta > *', { opacity: 0, y: 20, scale: 0.92, duration: 0.6, stagger: 0.1 }, '-=0.5')
        .from('.hero__stats', { opacity: 0, y: 40, duration: 0.9 }, '-=0.4')
        .from('.hero__visual', { opacity: 0, scale: 0.9, rotate: -4, duration: 1.2, ease: 'power4.out' }, 0.3)
        .from('.hero__scroll', { opacity: 0, duration: 0.6 }, '-=0.4')
        .add(() => root.current?.classList.add('is-in'), '-=0.6')
    }, root)
    return () => ctx.revert()
  }, [ready])

  // Apple-style scroll-out: content eases back and fades as the next scene arrives
  useEffect(() => {
    if (prefersReducedMotion()) return undefined
    const el = root.current
    const ctx = gsap.context(() => {
      const st = { trigger: el, start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('.hero__grid', { y: -80, scale: 0.94, opacity: 0.1, ease: 'none', scrollTrigger: st })
      gsap.to('.hero__statswrap', { y: -40, opacity: 0, ease: 'none', scrollTrigger: st })
      gsap.to('.particles', { opacity: 0.2, ease: 'none', scrollTrigger: st })
    }, el)
    return () => ctx.revert()
  }, [])

  // Pointer parallax: one rAF-throttled CSS-variable update
  useEffect(() => {
    const el = root.current
    if (prefersReducedMotion() || !window.matchMedia('(hover:hover) and (pointer:fine)').matches) return undefined
    let raf = 0, nx = 0, ny = 0
    const apply = () => { raf = 0; el.style.setProperty('--px', nx.toFixed(3)); el.style.setProperty('--py', ny.toFixed(3)) }
    const move = (e) => {
      const r = el.getBoundingClientRect()
      nx = (e.clientX - r.left) / r.width - 0.5; ny = (e.clientY - r.top) / r.height - 0.5
      if (!raf) raf = requestAnimationFrame(apply)
    }
    el.addEventListener('pointermove', move, { passive: true })
    return () => { el.removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])

  return (
    <>
      <section id="top" className="hero" ref={root}>
        <ParticleField />
        <span className="glow glow--a" aria-hidden="true" />
        <span className="glow glow--b" aria-hidden="true" />
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="hero__eyebrow"><span className="dot" /> ANURAG KUMAR <span className="sep">/</span> PMO | Technical Project Management | AI &amp; Automation</p>
            <h1 className="hero__title" aria-label={HEADLINE}>
              {HEADLINE.split(' ').map((w, i) => (
                <span className={`hero__word ${ACCENT.has(w) ? 'hero__word--accent' : ''}`} aria-hidden="true" key={i}><span>{w}</span></span>
              ))}
            </h1>
            <p className="hero__lead">I lead digital projects, coordinate cross-functional teams and bring technology, business operations and AI together to deliver meaningful results.</p>
            <p className="hero__lead hero__lead--sub">With experience across 50+ released projects, I combine project leadership, technical understanding and AI-driven process improvement to help teams deliver better digital experiences.</p>
            <div className="hero__cta">
              <a className="btn btn--coral" href="#work">Explore My Work <ArrowRight size={18} aria-hidden="true" /></a>
              <a className="btn btn--outline-light" href="#contact">Let’s Connect</a>
            </div>
          </div>

          <div className="hero__visual">
            <svg className="hero__orbit" viewBox="0 0 520 520" aria-hidden="true">
              <circle cx="260" cy="260" r="236" className="orb orb--1" />
              <circle cx="260" cy="260" r="176" className="orb orb--2" />
              <circle cx="260" cy="260" r="116" className="orb orb--3" />
              <g className="orb__spin"><circle cx="260" cy="24" r="7" fill="#D66A4B" /></g>
              <g className="orb__spin orb__spin--rev"><circle cx="260" cy="84" r="5" fill="#fff" /></g>
              <g className="orb__spin orb__spin--slow"><circle cx="260" cy="144" r="4" fill="#D66A4B" /></g>
            </svg>
            <figure className="portrait">
              <img src={`${import.meta.env.BASE_URL}portrait.webp`} alt="Portrait of Anurag Kumar" width="800" height="800" fetchPriority="high" />
            </figure>
            <span className="float-chip float-chip--a">PMO</span>
            <span className="float-chip float-chip--b">AI Workflows</span>
            <span className="float-chip float-chip--c">Delivery</span>
          </div>
        </div>

        <div className="container hero__statswrap">
          <dl className="hero__stats">
            {stats.map((s) => (
              <div className="hero__stat" key={s.label}>
                <dd><Counter value={s.value} suffix={s.suffix} start={ready} /></dd>
                <dt>{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <a className="hero__scroll" href="#about" aria-label="Scroll to About section">
          <span>Scroll</span><span className="hero__scrollline"><ArrowDown size={14} aria-hidden="true" /></span>
        </a>
      </section>
      <Marquee items={TICKER} variant="marquee--coral" speed={34} />
    </>
  )
}
