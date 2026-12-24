import Icon from '../components/Icon'
import Calculator from '../components/Calculator'
import { ChartLineArt } from '../components/Art'
import { JOIN, CALCULATOR } from '../data/content'

/**
 * The one dark band on the homepage: the deep teal trading strip.
 * Join copy on the left, the growth calculator on the right.
 */
export default function TealBand() {
  return (
    <section className="teal-band" id="join">
      <ChartLineArt className="teal-band__chart" />
      <div className="container">
        <div className="teal-grid">
          <div className="teal__copy">
            <span className="kicker kicker--bronze" data-reveal>
              {JOIN.kicker}
            </span>
            <h2 data-reveal>{JOIN.title}</h2>
            <p data-reveal>{JOIN.text}</p>
            <ul className="teal__points">
              {JOIN.points.map((point) => (
                <li key={point} data-reveal>
                  <span className="point-mark point-mark--bronze">
                    <Icon name="check" size={14} strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <a
              className="btn btn--bronze btn--lg"
              href="https://vectorai360.com/"
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
            >
              Create Your Free Account
            </a>
          </div>

          <div className="teal__calc" data-reveal>
            <div className="teal__calc-head">
              <span className="kicker kicker--bronze">{CALCULATOR.kicker}</span>
              <h3>{CALCULATOR.title}</h3>
              <p>{CALCULATOR.text}</p>
            </div>
            <Calculator />
          </div>
        </div>
      </div>
    </section>
  )
}
