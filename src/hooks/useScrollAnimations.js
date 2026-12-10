import { useEffect } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap'

/**
 * Declarative scroll animations driven by data attributes:
 *  data-reveal          fade-up when entering the viewport
 *  data-stagger         children fade up one after another
 *  data-mask            clip-path image reveal (inner img scales down)
 *  data-parallax        subtle parallax on an <img> inside its container
 *  data-progress        scrubbed scaleY line (timeline progress)
 *  data-bar             bars grow from the baseline
 *  data-draw            SVG path draws in
 *  data-bg="#hex"       page background eases to this colour while the section is in view
 * Transform/opacity/clip-path only. Skipped entirely for prefers-reduced-motion.
 */
export function useScrollAnimations(deps = []) {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      const once = (trigger, start = 'top 88%') => ({ trigger, start, once: true })

      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, { y: 36, opacity: 0, duration: 0.9, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: once(el) })
      })

      gsap.utils.toArray('[data-stagger]').forEach((el) => {
        gsap.from(el.children, {
          y: 48, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'transform,opacity',
          scrollTrigger: once(el, 'top 85%'),
        })
      })

      gsap.utils.toArray('[data-mask]').forEach((el) => {
        gsap.fromTo(el, { clipPath: 'inset(0% 0% 100% 0% round 18px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 18px)', duration: 1.2, ease: 'power4.inOut', scrollTrigger: once(el, 'top 90%') })
      })

      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        const img = el.querySelector('img')
        if (!img) return
        gsap.fromTo(img, { yPercent: -7 }, {
          yPercent: 7, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })

      gsap.utils.toArray('[data-progress]').forEach((el) => {
        gsap.fromTo(el, { scaleY: 0 }, {
          scaleY: 1, ease: 'none', transformOrigin: 'top center',
          scrollTrigger: { trigger: el.parentElement, start: 'top 70%', end: 'bottom 70%', scrub: 0.4 },
        })
      })

      gsap.utils.toArray('[data-bar]').forEach((el, i) => {
        gsap.fromTo(el, { scaleY: 0 }, {
          scaleY: 1, transformOrigin: 'bottom center', duration: 0.9, ease: 'power3.out', delay: i * 0.05,
          scrollTrigger: once(el, 'top 92%'),
        })
      })

      gsap.utils.toArray('[data-draw]').forEach((el) => {
        const len = el.getTotalLength ? el.getTotalLength() : 600
        gsap.fromTo(el, { strokeDasharray: len, strokeDashoffset: len },
          { strokeDashoffset: 0, duration: 1.6, ease: 'power2.out', scrollTrigger: once(el, 'top 92%') })
      })

      gsap.utils.toArray('[data-bg]').forEach((el) => {
        const root = document.documentElement
        const to = el.dataset.bg
        ScrollTrigger.create({
          trigger: el, start: 'top 60%', end: 'bottom 40%',
          onToggle: (self) => gsap.to(root, { '--page-bg': self.isActive ? to : '#F8F8F5', duration: 0.6, overwrite: 'auto' }),
        })
      })
    })
    const refresh = window.setTimeout(() => { ScrollTrigger.refresh() }, 500)
    return () => {
      window.clearTimeout(refresh)
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
