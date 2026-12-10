import { ArrowUpRight } from 'lucide-react'

export default function ProjectCard({ project, index = 0, lazy = true }) {
  const { name, url, categoryLabel, image, alt, description, role } = project
  return (
    <article className={`pcard ${index % 2 === 1 ? 'pcard--offset' : ''}`}>
      <a data-tilt className="pcard__media" href={url} target="_blank" rel="noopener noreferrer" aria-label={`${name}: view live website (opens in a new tab)`}>
        <div className="pcard__mask">
          <div className="pcard__zoom">
            <img src={image} alt={alt} width="1440" height="900" loading={lazy ? 'lazy' : 'eager'} decoding="async" />
          </div>
          <span className="pcard__view">View live <ArrowUpRight size={16} /></span>
        </div>
      </a>
      <div className="pcard__body">
        <p className="pcard__cat">{categoryLabel}</p>
        <h3 className="pcard__title">
          <a href={url} target="_blank" rel="noopener noreferrer"><span>{name}</span> <ArrowUpRight className="pcard__arrow" size={22} aria-hidden="true" /></a>
        </h3>
        <p className="pcard__desc">{description}</p>
        <p className="pcard__role"><strong>My role</strong>{role}</p>
        <a className="link" href={url} target="_blank" rel="noopener noreferrer">View Live Website <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </article>
  )
}
