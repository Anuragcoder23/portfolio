import { ArrowUpRight, Download, Mail, MapPin } from 'lucide-react'
import Heading from '../components/Heading'
import Marquee from '../components/Marquee'
import { profile } from '../data/site'

const topics = ['Digital transformation', 'Technology projects', 'AI implementation', 'Operational improvement']

export default function ContactSection() {
  const rows = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: ArrowUpRight, label: 'LinkedIn', value: 'Anurag Kumar', href: profile.linkedin, external: true },
    { icon: Download, label: 'Resume', value: 'Download PDF', href: profile.resume, download: true },
    { icon: MapPin, label: 'Location', value: profile.location },
  ]
  return (
    <section id="contact" className="contact">
      <Marquee items={['Let’s work together', 'Let’s build something great']} variant="marquee--outline" speed={60} />
      <span className="ring ring--1" aria-hidden="true" />
      <span className="ring ring--2" aria-hidden="true" />
      <div className="container contact__inner">
        <p className="eyebrow eyebrow--light" data-reveal>Contact</p>
        <div className="cx">
          <div className="cx__intro">
            <Heading className="heading--light">Have a Project in Mind?</Heading>
            <p data-reveal>I’m always interested in connecting with people working on digital transformation, technology projects, AI implementation and operational improvement.</p>
            <p data-reveal>Whether it’s discussing a project, exploring collaboration or sharing ideas about technology and project management, I’d be happy to connect.</p>
            <ul className="cx__topics" data-stagger aria-label="Topics I enjoy discussing">
              {topics.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <div className="cx__cta" data-reveal>
              <a className="btn btn--coral" href={`mailto:${profile.email}`}><Mail size={18} aria-hidden="true" /> Send an Email</a>
              <a className="btn btn--outline-light" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><ArrowUpRight size={18} aria-hidden="true" /> Connect on LinkedIn</a>
            </div>
          </div>

          <aside className="cx__card" data-reveal aria-label="Contact details">
            <h3 className="cx__title">Get in touch</h3>
            <ul>
              {rows.map(({ icon: Icon, label, value, href, external, download }) => {
                const inner = (
                  <>
                    <span className="cx__icon" aria-hidden="true"><Icon size={20} /></span>
                    <span className="cx__text"><small>{label}</small><strong>{value}</strong></span>
                    {href && <ArrowUpRight className="cx__go" size={18} aria-hidden="true" />}
                  </>
                )
                return (
                  <li key={label}>
                    {href ? (
                      <a className="cx__row" href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...(download ? { download: true } : {})}>{inner}</a>
                    ) : (
                      <div className="cx__row cx__row--static">{inner}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
