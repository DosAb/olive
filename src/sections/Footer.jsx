import { FOOTER_COLS } from '../data/content'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__shell">
        <div className="footer__cols">
          <div className="footer__brand">
            <img src="/imgs/design/logo.png" alt="Terla FMCG Ltd" />
            <p>
              Fast-moving consumer goods, sourced and distributed. Nostro olive oil is our
              Portuguese line.
            </p>
          </div>

          {FOOTER_COLS.map(({ heading, links }) => (
            <div className="footer__col" key={heading}>
              <h4 className="footer__heading">{heading}</h4>
              {links.map(({ href, label }) => (
                <a className="footer__link" href={href} key={label}>
                  {label}
                </a>
              ))}
            </div>
          ))}

          <div className="footer__col">
            <h4 className="footer__heading">Contact</h4>
            <a className="footer__link" href="mailto:trade@terlafmcg.com">
              trade@terlafmcg.com
            </a>
            <span className="footer__hours">Mon–Fri, 09:00–17:30</span>
          </div>
        </div>

        <div className="footer__legal">
          <span>© {new Date().getFullYear()} Terla FMCG Ltd. All rights reserved.</span>
          <span>Nostro — pomace olive oil blend. Product from Portugal.</span>
        </div>
      </div>
    </footer>
  )
}
