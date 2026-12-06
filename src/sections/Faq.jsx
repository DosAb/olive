import { useLayoutEffect, useRef, useState } from 'react'
import useReveal from '../hooks/useReveal'
import { FAQS } from '../data/content'
import { Plus } from '../components/Icons'

function Item({ q, a, open, onToggle, id }) {
  const panel = useRef(null)

  // `height: auto` has nothing to transition to, so the panel is driven
  // from its own measured content height instead.
  useLayoutEffect(() => {
    const el = panel.current
    if (!el) return
    el.style.height = open ? `${el.scrollHeight}px` : '0px'
  }, [open])

  return (
    <div className="faq__item">
      <button
        className="faq__btn"
        aria-expanded={open}
        aria-controls={`faq-panel-${id}`}
        id={`faq-btn-${id}`}
        onClick={onToggle}
      >
        <span>{q}</span>
        <Plus />
      </button>

      <div
        className="faq__panel"
        id={`faq-panel-${id}`}
        role="region"
        aria-labelledby={`faq-btn-${id}`}
        ref={panel}
      >
        <p className="u-pretty">{a}</p>
      </div>
    </div>
  )
}

export default function Faq() {
  const scope = useReveal()
  const [open, setOpen] = useState(null)

  return (
    <section className="faq" id="faq" ref={scope}>
      <div className="faq__grid">
        <div className="faq__head">
          <span className="faq__eyebrow" data-reveal>
            Questions
          </span>
          <h2 className="faq__title u-balance" data-reveal>
            What buyers ask first
          </h2>
          <p className="faq__lede u-pretty" data-reveal>
            Anything else, ask the trade desk — answers come back the same working day.
          </p>
        </div>

        <div className="faq__list">
          {FAQS.map((item, i) => (
            <Item
              key={item.q}
              id={i}
              q={item.q}
              a={item.a}
              open={open === i}
              onToggle={() => setOpen(open === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
