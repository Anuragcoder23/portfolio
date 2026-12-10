import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data/site'

export default function Navbar({ onHome = true }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    let last = false
    const onScroll = () => {
      const s = window.scrollY > 24
      if (s !== last) { last = s; setScrolled(s) }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!onHome) return undefined
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    navLinks.forEach((l) => { const el = document.getElementById(l.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [onHome])

  useEffect(() => { setOpen(false) }, [onHome])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const href = (id) => (onHome ? `#${id}` : `#${id}`)

  return (
    <header className={`nav ${scrolled || open ? 'nav--solid' : ''} ${onHome && !scrolled && !open ? 'nav--ondark' : ''}`}>
      <div className="container nav__inner">
        <a className="nav__brand" href={onHome ? '#top' : '#/'} onClick={() => setOpen(false)} aria-label="Anurag Kumar, home">
          <span className="nav__mark">AK</span>
          <span className="nav__name">Anurag Kumar</span>
        </a>
        <nav className="nav__links" aria-label="Primary">
          {onHome ? navLinks.map((l) => (
            <a key={l.id} href={href(l.id)} className={`nav__link ${active === l.id ? 'is-active' : ''}`} aria-current={active === l.id ? 'true' : undefined}>
              {l.label}
            </a>
          )) : <a className="nav__link" href="#/">← Back to portfolio</a>}
        </nav>
        <a className="btn btn--small btn--primary nav__cta" href={onHome ? '#contact' : `mailto:${profile.email}`}>Let’s Connect</a>
        <button className="nav__toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        {onHome ? navLinks.map((l) => (
          <a key={l.id} href={href(l.id)} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>{l.label}</a>
        )) : <a href="#/" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>← Back to portfolio</a>}
      </div>
    </header>
  )
}
