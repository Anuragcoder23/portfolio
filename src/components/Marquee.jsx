/** Decorative infinite ticker. Hidden from assistive tech because the content is repeated. */
export default function Marquee({ items, reverse = false, variant = '', speed = 38 }) {
  const group = items.map((t, i) => (
    <span className="marquee__item" key={i}>{t}<i aria-hidden="true">✦</i></span>
  ))
  return (
    <div className={`marquee ${variant}`} aria-hidden="true">
      <div className="marquee__track" style={{ animationDuration: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' }}>
        <div className="marquee__group">{group}</div>
        <div className="marquee__group">{group}</div>
      </div>
    </div>
  )
}
