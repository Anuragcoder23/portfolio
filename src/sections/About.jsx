import { Code, Gauge, Sparkles, Users } from 'lucide-react'
import Heading from '../components/Heading'
import { capabilities } from '../data/site'

const icons = [Users, Code, Sparkles, Gauge]

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <div className="about__left">
          <p className="eyebrow" data-reveal>About</p>
          <Heading>Beyond Project Management. Building Better Ways to Work.</Heading>
          <svg className="badge" viewBox="0 0 200 200" role="img" aria-label="PMO, technical project management, AI and automation" data-reveal>
            <defs><path id="badge-path" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" /></defs>
            <g className="badge__ring">
              <text><textPath href="#badge-path" startOffset="0">PMO • TECHNICAL PROJECT MANAGEMENT • AI &amp; AUTOMATION • </textPath></text>
            </g>
            <circle className="badge__core" cx="100" cy="100" r="40" />
            <text className="badge__ak" x="100" y="109" textAnchor="middle">AK</text>
          </svg>
        </div>
        <div className="about__right">
          <div className="prose" data-stagger>
            <p className="prose__lead">I’m a technical project management professional with experience managing digital projects, leading cross-functional coordination and improving operational workflows.</p>
            <p>My journey combines a foundation in Computer Science with practical experience in project management, technical delivery, client communication and AI implementation.</p>
            <p>At Growth99, I work across teams including Development, Design, QA, SEO and Operations, coordinating approximately 30 team members and managing technical delivery across multiple projects.</p>
            <p>I’m particularly interested in the intersection of project management, technology and artificial intelligence, where better processes and smarter tools can create meaningful operational improvements.</p>
          </div>
          <ul className="caps" data-stagger>
            {capabilities.map((c, i) => {
              const Icon = icons[i]
              return (
                <li key={c.title} className="cap" data-tilt>
                  <span className="cap__icon"><Icon size={20} aria-hidden="true" /></span>
                  <span className="cap__n">0{i + 1}</span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
