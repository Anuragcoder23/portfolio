import { useEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../hooks/gsap'

/** Number that counts up once when it enters the viewport. */
export default function Counter({ value, suffix = '', start }) {
  const ref = useRef(null)
  const [n, setN] = useState(prefersReducedMotion() ? value : 0)

  useEffect(() => {
    if (prefersReducedMotion() || !start) return undefined
    const obj = { v: 0 }
    const tween = gsap.to(obj, {
      v: value, duration: 1.8, ease: 'power3.out', delay: 0.2,
      onUpdate: () => setN(Math.round(obj.v)),
    })
    return () => tween.kill()
  }, [start, value])

  return <span ref={ref}>{n}{suffix}</span>
}
