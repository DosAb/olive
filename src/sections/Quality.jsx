import useReveal from '../hooks/useReveal'
import { QUALITY_CARDS } from '../data/content'
import { FeatureIcon } from '../components/Icons'

export default function Quality() {
  const scope = useReveal()

  return (
    <section className="quality" id="quality" ref={scope}>
      <div className="quality__scrim" />

      <div className="quality__shell">
        <div className="quality__head">
          <span className="quality__eyebrow" data-reveal>
            Why pomace
          </span>
          <h2 className="quality__title u-balance" data-reveal>
            Chosen for heat, not for headlines
          </h2>
          <p className="quality__lede u-pretty" data-reveal>
            Four reasons kitchens and wholesalers keep it on the shelf.
          </p>
        </div>

        <div className="quality__grid" data-stagger>
          {QUALITY_CARDS.map(({ icon, title, text }) => (
            <article className="quality__card" key={title} data-reveal>
              <FeatureIcon name={icon} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
