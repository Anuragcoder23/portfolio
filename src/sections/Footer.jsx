import { profile } from '../data/site'
import { prefersReducedMotion, setMotion } from '../hooks/gsap'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <p>{profile.title}</p>
        <button type="button" className="footer__motion" onClick={() => setMotion(prefersReducedMotion())} aria-pressed={!prefersReducedMotion()}>
          Animations: {prefersReducedMotion() ? 'Off' : 'On'}
        </button>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}
