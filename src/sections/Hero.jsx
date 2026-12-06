import { Fragment, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import useReveal from '../hooks/useReveal'
import { ArrowRight } from '../components/Icons'

const IDEAL_FOR = ['Frying', 'Oven', 'Seasoning', '5 formats']

export default function Hero() {
  const scope = useReveal()
  const inner = useRef(null)

  // First-view tier: a staggered entrance is affordable here and nowhere else.
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      gsap.from('[data-hero-in]', {
        opacity: 0,
        y: 18,
        duration: 0.85,
        stagger: 0.06,
        ease: 'power2.out',
        delay: 0.1,
      })
    },
    { scope: inner }
  )

  return (
    <section className="hero" id="hero" ref={scope}>
      <div className="hero__scrim" />

      <div className="hero__shell" ref={inner}>
        <div className="hero__body">
          <span className="hero__badge" data-hero-in>
            Nostro · Product from Portugal
          </span>

          <h1 className="hero__title u-balance" data-hero-in>
            Pomace olive oil, blended for the working kitchen.
          </h1>

          <p className="hero__lede u-pretty" data-hero-in>
            Refined pomace olive oil blended back with virgin olive oil — mild on the palate,
            stable in the pan. Packed in five formats, from a 750&nbsp;ml table bottle to a
            5&nbsp;litre catering tin.
          </p>

          <div className="hero__actions" data-hero-in>
            <a className="hero__cta" href="#sizes">
              Choose your size
              <ArrowRight />
            </a>
            <a className="hero__cta--ghost" href="#trade">
              Trade enquiries
            </a>
          </div>

          <div className="hero__meta" data-hero-in>
            <span className="hero__meta-label">Ideal for</span>
            {IDEAL_FOR.map((item, i) => (
              <Fragment key={item}>
                {i > 0 && <span className="hero__dot" aria-hidden="true" />}
                <span className="hero__meta-item">{item}</span>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
