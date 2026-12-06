import useReveal from '../hooks/useReveal'
import { USES } from '../data/content'

export default function Uses() {
  const scope = useReveal()

  return (
    <section className="uses" id="uses" ref={scope}>
      <div className="uses__shell">
        <div className="uses__grid" data-stagger>
          {USES.map(({ index, title, text }) => (
            <div className="uses__item" key={index} data-reveal>
              <span className="uses__index">{index}</span>
              <h3 className="uses__title">{title}</h3>
              <p className="uses__text u-pretty">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
