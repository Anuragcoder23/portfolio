import Heading from '../components/Heading'
import { reporting } from '../data/site'

export default function AnalyticsSection() {
  return (
    <section id="reporting" className="section reporting">
      <div className="container reporting__grid">
        <div>
          <p className="eyebrow" data-reveal>Data &amp; Reporting</p>
          <Heading>Data-Driven Reporting &amp; Project Visibility.</Heading>
          <p className="section__sub" data-reveal>Good project management requires more than tracking tasks. It requires understanding progress, identifying risks and communicating the right information to stakeholders.</p>
          <ul className="ticks" data-stagger>
            {reporting.map((r) => <li key={r}>{r}</li>)}
          </ul>
          <div className="tools" data-reveal>
            <span className="tools__label">Tools</span>
            {['Microsoft Excel', 'Google Sheets', 'Power BI'].map((t) => <span className="chip" key={t}>{t}</span>)}
          </div>
        </div>

        <figure className="repimg" data-reveal>
          <img src={`${import.meta.env.BASE_URL}reporting.webp`} alt="Illustrative mockup of a monthly performance report with status tiles, trend chart and task table" width="1200" height="900" loading="lazy" />
        </figure>
      </div>
    </section>
  )
}
