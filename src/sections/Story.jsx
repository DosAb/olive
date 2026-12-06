import useReveal from '../hooks/useReveal'
import { STORY_SPECS } from '../data/content'

export default function Story() {
  const scope = useReveal()

  return (
    <section className="story" id="story" ref={scope}>
      <img
        className="story__leaf"
        data-parallax="-0.03"
        src="/imgs/design/green-leaf.png"
        alt=""
        aria-hidden="true"
      />

      <div className="story__grid">
        <div className="story__media">
          <div className="story__figure" data-reveal-img>
            <img
              className="story__photo"
              src="/imgs/design/oil-jug.png"
              alt="Nostro olive oil decanted into a corked glass jug"
            />
          </div>
          <div className="story__inset" data-reveal-img>
            <img src="/imgs/design/olives-bowl.png" alt="A bowl of table olives" />
          </div>
        </div>

        <div className="story__copy" data-stagger>
          <span className="story__eyebrow" data-reveal>
            The blend
          </span>

          <h2 className="story__title u-balance" data-reveal>
            What&rsquo;s actually in the bottle
          </h2>

          <p className="story__text u-pretty" data-reveal>
            Pomace oil is drawn from the olive pulp left behind after the first press. It is
            refined, then blended back with virgin olive oil to return colour, aroma and a little
            of the fruit.
          </p>

          <p className="story__text u-pretty" data-reveal>
            The result sits deliberately apart from extra virgin: milder in flavour, steadier under
            heat, and priced for the volumes a kitchen actually gets through. It belongs beside the
            fryer and the roasting tray, not on the salad.
          </p>

          <dl className="story__specs" data-reveal>
            {STORY_SPECS.map(([term, value]) => (
              <div className="story__spec" key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
