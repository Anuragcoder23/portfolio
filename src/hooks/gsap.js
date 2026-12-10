import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Animations are ON by default. A visitor can switch them off with the "Motion" toggle in the footer
 * (remembered in localStorage) or with ?motion=off. ?motion=on forces them on.
 */
const param = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('motion') : null
const stored = () => { try { return window.localStorage.getItem('motion') } catch { return null } }
export const prefersReducedMotion = () => typeof window !== 'undefined' && (param === 'off' || (param !== 'on' && stored() === 'off'))
export const setMotion = (on) => { try { window.localStorage.setItem('motion', on ? 'on' : 'off') } catch { /* ignore */ } window.location.href = window.location.pathname + window.location.hash }

if (typeof window !== 'undefined') {
  document.documentElement.classList.toggle('motion-off', prefersReducedMotion())
  window.__ST = ScrollTrigger
}

export { gsap, ScrollTrigger }
