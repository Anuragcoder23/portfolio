import { filters } from '../data/projects'

export default function FilterBar({ active, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Filter projects by category">
      {filters.map((f) => (
        <button key={f} className={`chip chip--btn ${active === f ? 'is-on' : ''}`} onClick={() => onChange(f)} aria-pressed={active === f}>{f}</button>
      ))}
    </div>
  )
}
