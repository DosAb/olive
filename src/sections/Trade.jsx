import { useState } from 'react'
import useReveal from '../hooks/useReveal'

export default function Trade() {
  const scope = useReveal()
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  // No backend wired yet — swap this for the real endpoint when there is one.
  function handleSubmit(event) {
    event.preventDefault()
    if (!email) return
    setSent(true)
  }

  return (
    <section className="trade" id="trade" ref={scope}>
      <div className="trade__card" data-reveal>
        <img className="trade__leaf" src="/imgs/design/green-leaf.png" alt="" aria-hidden="true" />

        <div className="trade__grid">
          <div className="trade__copy">
            <h2 className="trade__title u-balance">Order Nostro through Terla</h2>
            <p className="trade__lede u-pretty">
              Send your volumes and destination and the trade desk will come back with pricing,
              lead times and pallet configuration.
            </p>
          </div>

          <form className="trade__form" onSubmit={handleSubmit}>
            <div className="trade__row">
              <input
                className="trade__input"
                type="email"
                required
                placeholder="Work email"
                aria-label="Work email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button className="trade__submit" type="submit">
                Request pricing
              </button>
            </div>

            {sent ? (
              <p className="trade__sent" role="status">
                Thanks — the trade desk will be in touch within one working day.
              </p>
            ) : (
              <p className="trade__fineprint">
                Trade enquiries only. We reply within one working day.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
