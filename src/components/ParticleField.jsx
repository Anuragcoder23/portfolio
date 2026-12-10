import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../hooks/gsap'

/** Lightweight canvas network: drifting nodes, soft links, reacts to the pointer. Pauses off-screen. */
export default function ParticleField() {
  const ref = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return undefined
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const parent = canvas.parentElement
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const mouse = { x: -9999, y: -9999 }
    let w = 0, h = 0, pts = [], raf = 0, visible = true

    const resize = () => {
      const r = parent.getBoundingClientRect()
      w = r.width; h = r.height
      canvas.width = w * dpr; canvas.height = h * dpr
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.max(24, Math.min(64, Math.floor((w * h) / 22000)))
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28,
        r: 1 + Math.random() * 1.6, c: Math.random() > 0.82,
      }))
    }

    const frame = () => {
      raf = requestAnimationFrame(frame)
      if (!visible) return
      ctx.clearRect(0, 0, w, h)
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > w) p.vx *= -1
        if (p.y < 0 || p.y > h) p.vy *= -1
        const dx = p.x - mouse.x, dy = p.y - mouse.y
        const d2 = dx * dx + dy * dy
        if (d2 < 16000) { const f = (1 - d2 / 16000) * 0.9; p.x += dx * 0.02 * f; p.y += dy * 0.02 * f }
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i]
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.283)
        ctx.fillStyle = a.c ? 'rgba(214,106,75,.9)' : 'rgba(255,255,255,.55)'; ctx.fill()
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy
          if (d < 15000) {
            ctx.strokeStyle = `rgba(255,255,255,${0.16 * (1 - d / 15000)})`
            ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
        const mx = a.x - mouse.x, my = a.y - mouse.y, md = mx * mx + my * my
        if (md < 24000) {
          ctx.strokeStyle = `rgba(214,106,75,${0.5 * (1 - md / 24000)})`
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke()
        }
      }
    }

    const onMove = (e) => { const r = parent.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top }
    const onLeave = () => { mouse.x = mouse.y = -9999 }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0 })
    io.observe(parent)
    const ro = new ResizeObserver(resize)
    ro.observe(parent)
    resize(); frame()
    parent.addEventListener('pointermove', onMove, { passive: true })
    parent.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect()
      parent.removeEventListener('pointermove', onMove); parent.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} className="particles" aria-hidden="true" />
}
