import { useState } from 'react'
import useReveal from '../hooks/useReveal'
import useProduct from '../stores/useProduct'
import { PRODUCTS } from '../data/products'
import Experience from '../scene/Experience'
import { DragArrows } from '../components/Icons'

export default function Sizes() {
  const scope = useReveal()
  const index = useProduct((state) => state.index)
  const setIndex = useProduct((state) => state.setIndex)

  const [ready, setReady] = useState(false)
  const [dragged, setDragged] = useState(false)

  return (
    <section className="sizes" id="sizes" ref={scope}>
      <div className="sizes__shell">
        <div className="sizes__head">
          <div className="sizes__head-copy">
            <span className="sizes__eyebrow" data-reveal>
              The range
            </span>
            <h2 className="sizes__title u-balance" data-reveal>
              Choose your size
            </h2>
          </div>
          <p className="sizes__note u-pretty" data-reveal>
            Spin the turntable, or pick a format below. Same oil in every one.
          </p>
        </div>

        <div className="sizes__grid">
          <div>
            <div
              className="sizes__stage"
              onPointerDown={() => setDragged(true)}
              role="img"
              aria-label={`${PRODUCTS[index].name} — drag to rotate`}
            >
              <div className="sizes__glow" />
              <div className="sizes__canvas">
                <Experience onReady={() => setReady(true)} />
              </div>
              <div className="sizes__loader" data-done={ready}>
                Loading
              </div>
            </div>

            <div className="sizes__hint" data-dismissed={dragged}>
              <DragArrows />
              <span>Drag to spin</span>
            </div>

            <div className="sizes__thumbs" role="tablist" aria-label="Pack formats">
              {PRODUCTS.map((product, i) => (
                <button
                  key={product.id}
                  className="sizes__thumb"
                  role="tab"
                  aria-selected={i === index}
                  aria-controls={`panel-${product.id}`}
                  onClick={() => setIndex(i)}
                >
                  <img src={product.thumb} alt="" />
                  <span>{product.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="sizes__panels">
            {PRODUCTS.map((product, i) => (
              <article
                key={product.id}
                id={`panel-${product.id}`}
                className="sizes__panel"
                data-active={i === index}
                aria-hidden={i !== index}
              >
                <span className="sizes__tag">{product.tag}</span>
                <h3>{product.name}</h3>
                <p className="u-pretty">{product.blurb}</p>

                <dl className="sizes__specs">
                  {product.specs.map(([term, value]) => (
                    <div key={term}>
                      <dt>{term}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>

                <a className="sizes__enquire" href="#trade" tabIndex={i === index ? 0 : -1}>
                  Enquire about this format
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
