import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Brand from '../components/Brand'

const produce = [
  { name: 'Tomato (Big)', avg: 58, min: 52, max: 64, quote: 72, change: '-4.9%', values: [52, 54, 53, 55, 57, 56, 58, 60, 59, 57, 55, 54, 56, 59, 61, 63, 62, 59, 58, 57, 84, 66, 61, 58] },
  { name: 'Red Potato', avg: 46, min: 42, max: 50, quote: 42, change: '-2.1%', values: [48, 46, 49, 44, 47, 45, 43, 48, 46, 46, 45, 47, 48, 44, 43, 46, 49, 47, 45, 46, 44, 47, 45, 46] },
  { name: 'Onion Dry (Indian)', avg: 68, min: 62, max: 74, quote: 70, change: '+3.0%', values: [65, 68, 66, 70, 73, 71, 69, 67, 68, 68, 65, 67, 69, 64, 66, 70, 72, 68, 69, 71, 67, 66, 68, 68] },
  { name: 'Cauliflower (Local)', avg: 56, min: 50, max: 61, quote: 60, change: '+3.7%', values: [49, 52, 51, 55, 53, 57, 55, 59, 55, 56, 52, 54, 57, 53, 55, 58, 60, 56, 57, 59, 55, 54, 56, 56] },
  { name: 'Cabbage', avg: 35, min: 30, max: 40, quote: 32, change: '-2.8%', values: [37, 36, 35, 36, 34, 33, 35, 36, 34, 35, 37, 36, 35, 34, 36, 37, 36, 35, 34, 35, 34, 33, 33, 33] },
  { name: 'Carrot', avg: 65, min: 60, max: 70, quote: 64, change: '-1.5%', values: [69, 68, 67, 66, 65, 66, 64, 65, 63, 64, 66, 65, 64, 63, 64, 65, 64, 63, 62, 63, 62, 61, 61, 61] },
]

function Sparkline({ values }) {
  const week = values.slice(-7)
  const low = Math.min(...week) - 2
  const high = Math.max(...week) + 2
  const points = week.map((value, index) => `${(index / (week.length - 1)) * 160},${56 - ((value - low) / (high - low)) * 44}`).join(' ')
  return <svg className="quick-check__sparkline" viewBox="0 0 160 60" role="img" aria-label="Illustrative seven-day price trend"><polyline points={points} /></svg>
}

function FeatureIcon({ type }) {
  const paths = {
    market: <><path d="M4 19h16M6 16V9m6 7V5m6 11v-4" /><path d="m4 7 5-3 5 2 6-3" /></>,
    history: <><path d="M3 12a9 9 0 1 0 2.6-6.4L3 8" /><path d="M3 3v5h5m4-1v5l3 2" /></>,
    alert: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z" /><path d="M10 21h4" /></>,
  }
  return <svg className="feature-icon" viewBox="0 0 24 24" aria-hidden="true">{paths[type]}</svg>
}

export default function Landing() {
  const [selected, setSelected] = useState(0)
  const [quote, setQuote] = useState(String(produce[0].quote))
  const navigate = useNavigate()
  const item = produce[selected]
  const quoteValue = Number(quote)
  const validQuote = quote.trim() !== '' && Number.isFinite(quoteValue) && quoteValue >= 0
  const difference = validQuote ? quoteValue - item.avg : 0
  const quoteState = !validQuote ? 'empty' : quoteValue > item.max ? 'high' : quoteValue < item.min ? 'below' : 'fair'
  const steps = [
    { icon: 'market', title: "Today's market", text: 'See the listed daily wholesale average and min–max price range.', action: 'View daily rates', to: '/dashboard#today-prices' },
    { icon: 'history', title: 'Price history', text: "Compare today's rate against 30, 90, and 365-day Kalimati trends.", action: 'Explore price trends', to: '/dashboard#price-history' },
    { icon: 'alert', title: 'Your watch price', text: 'Set a target threshold and get alerted when market prices drop.', action: 'Set a price alert', to: '/dashboard#price-alert' },
  ]

  const chooseProduce = (index) => setSelected(index)

  return (
    <div className="landing-page">
      <header className="landing-header"><div className="landing-header__inner"><Brand /><nav className="landing-nav" aria-label="Account"><Link to="/login">Log in</Link><Link className="landing-nav__action" to="/register">Create an account</Link></nav></div></header>
      <main>
        <section className="landing-hero landing-container" aria-labelledby="landing-title">
          <div className="landing-hero__copy">
            <h1 className="landing-hero__title" id="landing-title">Check the price behind the claim.</h1>
            <p className="landing-hero__description">Compare a quoted produce price with Kalimati market history. Review today&apos;s average, recent movement, and past prices before deciding what a rate means.</p>
            <form className="landing-quick-form" onSubmit={(event) => { event.preventDefault(); navigate('/dashboard', { state: { commodity: item.name } }) }}>
              <label htmlFor="quick-produce">Start with a produce</label>
              <div className="landing-quick-form__controls"><select id="quick-produce" value={selected} onChange={(event) => chooseProduce(Number(event.target.value))}>{produce.map((crop, index) => <option key={crop.name} value={index}>{crop.name}</option>)}</select><button className="landing-primary-action" type="submit">Explore price history <span aria-hidden="true">→</span></button></div>
            </form>
            <span className="landing-unit-pill"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.5" /><path d="M10 9v5m0-8h.01" /></svg>Prices shown in NPR (Rs) per kg</span>
          </div>
          <section className="quick-check" aria-label={`${item.name} market snapshot`}>
            <div className="quick-check__heading"><div><span className="quick-check__eyebrow">QUICK PRICE CHECK</span><h2>{item.name}</h2></div><span className="quick-check__live"><i /> Kalimati reference</span></div>
            <div className="quick-check__price-row"><div><span className="quick-check__caption">Today&apos;s average</span><strong>Rs {item.avg}<small>/kg</small></strong><span className="quick-check__range">Range Rs {item.min}–{item.max}</span></div><Sparkline values={item.values} /></div>
            <div className={`quick-check__comparison is-${quoteState}`} aria-live="polite"><span className="quick-check__comparison-mark" aria-hidden="true">{quoteState === 'high' ? '↑' : quoteState === 'below' ? '↓' : quoteState === 'fair' ? '✓' : '·'}</span><div className="quick-check__comparison-copy"><strong>{quoteState === 'empty' ? 'Add a quote to see how it compares' : quoteState === 'fair' ? "Fair rate · within today's range" : quoteState === 'high' ? `Rs ${Math.abs(difference).toFixed(2).replace(/\.00$/, '')} above market average` : `Rs ${(item.min - quoteValue).toFixed(2).replace(/\.00$/, '')} below market range`}</strong><span className="quick-check__comparison-detail">{quoteState === 'high' ? `+${((difference / item.avg) * 100).toFixed(1)}% vs. Kalimati avg Rs ${item.avg}/kg` : quoteState === 'below' ? `Unusually low vs. Rs ${item.avg}/kg average` : `Rs ${item.min}–${item.max}/kg`}</span><label htmlFor="quick-quote">Your quote <span className="quick-quote-input"><span>Rs</span><input id="quick-quote" type="number" min="0" step="0.01" inputMode="decimal" value={quote} onChange={(event) => setQuote(event.target.value)} aria-describedby="quote-unit" /></span><span id="quote-unit">per kg</span></label></div></div>
            <p className="quick-check__footnote">Type any quoted price above to test against today&apos;s Kalimati average.</p>
          </section>
        </section>

        <section className="market-pulse landing-container" aria-labelledby="market-pulse-title"><div className="market-pulse__intro"><div><span className="market-pulse__eyebrow">DAILY REFERENCE</span><h2 id="market-pulse-title">Today&apos;s Kalimati Pulse</h2></div><p>Choose a staple to update your snapshot</p></div><div className="market-pulse__items">{produce.slice(1).map((crop) => { const index = produce.indexOf(crop); return <button type="button" key={crop.name} className={`pulse-chip${selected === index ? ' is-selected' : ''}`} aria-pressed={selected === index} onClick={() => chooseProduce(index)}><span className="pulse-chip__name">{crop.name}</span><strong className="pulse-chip__price">Rs {crop.avg}</strong><span className={`pulse-chip__change${crop.change.startsWith('+') ? ' is-up' : ' is-down'}`}>{crop.change}</span></button> })}</div><p className="market-pulse__note">Illustrative sample market references, not live quotes.</p></section>

        <section className="landing-features landing-container" aria-labelledby="features-heading"><div className="landing-features__intro"><h2 id="features-heading">A little more context. A clearer decision.</h2><p>Three ways to make sense of a produce price.</p></div><div className="landing-feature-grid">{steps.map((step, index) => <article className="landing-feature" key={step.title}><div className="landing-feature__top"><span className="landing-feature__number">0{index + 1}</span><span className="landing-feature__icon-badge"><FeatureIcon type={step.icon} /></span></div><h3>{step.title}</h3><p>{step.text}</p><Link className="landing-feature__action" to={step.to}>{step.action}<span aria-hidden="true">→</span></Link></article>)}</div></section>
      </main>
      <footer className="landing-footer"><div className="landing-container landing-footer__inner"><div className="landing-footer__top"><Brand /><nav aria-label="Policies"><Link to="/terms">Terms of use</Link><Link to="/privacy">Privacy policy</Link></nav></div><div className="landing-footer__bottom"><p>Use market history as context for a quote—not as a guarantee of the price available at every retail shop or location.</p><span>Market context, not a price guarantee.</span></div></div></footer>
    </div>
  )
}
