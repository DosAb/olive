import { useEffect, useState } from 'react'
import { NAV_LINKS } from '../data/content'

export default function Nav() {
  const [stuck, setStuck] = useState(false)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav${stuck ? ' nav--stuck' : ''}`}>
      <a className="nav__brand" href="#hero" aria-label="Terla FMCG Ltd — home">
        <img className="nav__logo" src="/imgs/design/logo.png" alt="Terla FMCG Ltd" />
      </a>

      <nav className="nav__links" aria-label="Primary">
        {NAV_LINKS.map(({ href, label }) => (
          <a key={href} className="nav__link" href={href}>
            {label}
          </a>
        ))}
      </nav>

      <a className="nav__cta" href="#trade">
        Request pricing
      </a>
    </header>
  )
}
