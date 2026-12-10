import { ArrowRight, Bot, FileSpreadsheet, LayoutDashboard, Plug } from 'lucide-react'
import Heading from '../components/Heading'
import { prefersReducedMotion } from '../hooks/gsap'
import { claudeSkills } from '../data/site'

function Flow({ nodes }) {
  return (
    <div className="flow" aria-hidden="true">
      {nodes.map((n, i) => (
        <span className="flow__group" key={n}>
          <span className="flow__node">{n}</span>
          {i < nodes.length - 1 && <span className="flow__arrow"><ArrowRight size={14} /></span>}
        </span>
      ))}
    </div>
  )
}

export default function AIAutomationSection() {
  return (
    <section id="ai" className="section ai">
      <div className="container">
        <p className="eyebrow eyebrow--light" data-reveal>AI &amp; Automation</p>
        <Heading className="heading--light">Making Project Operations Smarter with AI.</Heading>
        <p className="section__sub section__sub--lg" data-reveal>Practical AI implementation. Better workflows. Smarter operations.</p>

        <div className="pipeline" data-reveal role="img" aria-label="Workflow: a website goes through seven custom Claude Skills, produces audit findings, and the team resolves them.">
          <svg viewBox="0 0 960 120" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <path id="pipe" className="pipe__path" d="M110 60 H850" data-draw />
            {!prefersReducedMotion() && (<circle r="6" className="pipe__pulse"><animateMotion dur="5s" repeatCount="indefinite" path="M110 60 H850" /></circle>)}
            {[
              { x: 110, t: 'Website', s: 'Pages & media' },
              { x: 363, t: '7 Claude Skills', s: 'Audit checks' },
              { x: 616, t: 'Findings', s: 'Issues flagged' },
              { x: 850, t: 'Team', s: 'Fixes & QA' },
            ].map((n) => (
              <g key={n.t} transform={`translate(${n.x} 60)`}>
                <circle r="9" className="pipe__node" />
                <circle r="16" className="pipe__ring" />
                <text y="-30" textAnchor="middle" className="pipe__t">{n.t}</text>
                <text y="40" textAnchor="middle" className="pipe__s">{n.s}</text>
              </g>
            ))}
          </svg>
        </div>

        <div className="ai__grid" data-stagger>
          <article data-tilt className="aicard aicard--wide">
            <span className="aicard__icon"><Bot size={22} aria-hidden="true" /></span>
            <h3>Custom Claude Skills</h3>
            <p>Created seven custom Claude Skills for website auditing. The audit capabilities include:</p>
            <ul className="checks">
              {claudeSkills.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </article>

          <article data-tilt className="aicard">
            <span className="aicard__icon"><LayoutDashboard size={22} aria-hidden="true" /></span>
            <h3>AI Manager Dashboard</h3>
            <p>Created an internal AI Manager Dashboard used across the company to support management visibility.</p>
            <figure className="shot">
              <img src={`${import.meta.env.BASE_URL}dashboard.webp`} alt="Illustrative mockup of a management dashboard with delivery status, workload chart and task list" width="1200" height="750" loading="lazy" />
            </figure>
          </article>

          <article data-tilt className="aicard">
            <span className="aicard__icon"><Plug size={22} aria-hidden="true" /></span>
            <h3>MCP Integrations</h3>
            <p>Experience configuring and using MCP integrations with tools such as Claude, WordPress and Basecamp.</p>
            <Flow nodes={['Claude', 'MCP', 'WordPress · Basecamp']} />
          </article>

          <article data-tilt className="aicard aicard--wide2">
            <span className="aicard__icon"><FileSpreadsheet size={22} aria-hidden="true" /></span>
            <h3>Google Workspace Automation</h3>
            <p>Experience working with Google Apps Script to automate operational workflows and reduce manual effort in the processes covered.</p>
            <Flow nodes={['Google Sheets', 'Apps Script', 'Automated workflow']} />
          </article>
        </div>
      </div>
    </section>
  )
}
