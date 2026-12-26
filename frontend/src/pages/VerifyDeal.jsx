import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Brand from '../components/Brand'
import { useAuth } from '../context/AuthContext'

const commodities = [
  { name: 'Tomato (Big)', wholesale: 58, min: 52, max: 64 },
  { name: 'Red Potato', wholesale: 46, min: 42, max: 50 },
  { name: 'Onion Dry (Indian)', wholesale: 68, min: 62, max: 74 },
  { name: 'Cauliflower (Local)', wholesale: 56, min: 50, max: 61 },
  { name: 'Cabbage', wholesale: 35, min: 30, max: 40 },
  { name: 'Carrot', wholesale: 65, min: 60, max: 70 },
]

const markup = 0.25

function money(value) {
  return Number(value).toLocaleString('en-NP', { maximumFractionDigits: 2 })
}

export default function VerifyDeal() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [commodityName, setCommodityName] = useState(commodities[0].name)
  const [quotedPrice, setQuotedPrice] = useState('120')
  const [quantity, setQuantity] = useState('2')
  const [recentChecks, setRecentChecks] = useState([
    { name: 'Cabbage', quote: 60, status: 'Fair' },
    { name: 'Cauliflower (Local)', quote: 82, status: 'Suspicious' },
    { name: 'Brinjal', quote: 85, status: 'Fair' },
  ])
  const commodity = useMemo(() => commodities.find((item) => item.name === commodityName) || commodities[0], [commodityName])
  const quote = Number(quotedPrice)
  const amount = Number(quantity)
  const validQuote = quotedPrice !== '' && Number.isFinite(quote) && quote > 0
  const validQuantity = quantity !== '' && Number.isFinite(amount) && amount > 0
  const fairLimit = commodity.wholesale * (1 + markup)
  const suspiciousLimit = fairLimit * 1.4
  const status = !validQuote ? 'waiting' : quote <= fairLimit ? 'fair' : quote <= suspiciousLimit ? 'high' : 'suspicious'
  const difference = validQuote ? quote - fairLimit : 0
  const totalQuote = validQuote && validQuantity ? quote * amount : 0
  const fairTotal = validQuantity ? fairLimit * amount : 0
  const extraTotal = totalQuote - fairTotal
  const railMax = Math.max(suspiciousLimit * 1.25, validQuote ? quote * 1.08 : 0, 1)
  const markerPosition = validQuote ? Math.min(100, (quote / railMax) * 100) : 0
  const wholesalePosition = (commodity.wholesale / railMax) * 100
  const fairPosition = (fairLimit / railMax) * 100
  const suspiciousPosition = (suspiciousLimit / railMax) * 100
  const displayName = user?.name || user?.email?.split('@')[0] || 'Account'
  const initials = displayName.slice(0, 2).toUpperCase()

  function checkDeal(event) {
    event.preventDefault()
    if (!validQuote || !validQuantity) return
    const verdict = quote <= fairLimit ? 'Fair' : quote <= suspiciousLimit ? 'Above fair' : 'Suspicious'
    setRecentChecks((items) => [{ name: commodity.name, quote, status: verdict }, ...items].slice(0, 4))
  }

  function logClaim() {
    navigate('/claims', { state: { claimDraft: {
      crop: commodity.name,
      description: `Vendor quote checked: Rs ${money(quote)}/kg for ${money(amount)} kg. Illustrative market reference: Rs ${commodity.wholesale}/kg; sample fair upper estimate: Rs ${money(fairLimit)}/kg.`,
      amount: money(totalQuote),
    } } })
  }

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  return (
    <div className="dashboard verify-deal-page">
      <header className="dashboard-header">
        <div className="dashboard-brand-nav">
          <Brand />
          <nav className="dashboard-nav" aria-label="Main navigation">
            <Link to="/dashboard">Dashboard</Link>
            <Link className="is-active" to="/verify-deal" aria-current="page">Verify deal</Link>
            <Link to="/dashboard#today-prices">Watchlist</Link>
            <Link to="/dashboard#price-alert">Alerts</Link>
          </nav>
        </div>
        <div className="dashboard-user">
          <Link className="dashboard-avatar-link" to="/profile" aria-label="Open profile">{user?.profile_picture ? <img className="dashboard-avatar" src={user.profile_picture} alt="" /> : <span className="dashboard-avatar" aria-hidden="true">{initials}</span>}</Link>
          <span>{displayName}</span>
          <span className="dashboard-role">{user?.role || 'consumer'}</span>
          <button className="dashboard-logout" type="button" onClick={handleLogout}>Log out</button>
        </div>
      </header>

      <main className="dashboard-main verify-deal-main">
        <div className="verify-deal-title"><h1>Verify a deal</h1><p>Enter the price a shop quoted you and see how it compares.</p></div>
        <div className="verify-deal-grid">
          <aside className="verify-deal-left">
            <form className="panel verify-form" onSubmit={checkDeal}>
              <label htmlFor="verify-commodity">Commodity</label>
              <select id="verify-commodity" value={commodityName} onChange={(event) => setCommodityName(event.target.value)}>
                {commodities.map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}
              </select>
              <div className="verify-form__row">
                <label htmlFor="verify-quote">Quoted price <span>(Rs per kg)</span><input id="verify-quote" type="number" min="0.01" step="0.01" inputMode="decimal" value={quotedPrice} onChange={(event) => setQuotedPrice(event.target.value)} /></label>
                <label htmlFor="verify-quantity">Quantity <span>(kg)</span><input id="verify-quantity" type="number" min="0.01" step="0.01" inputMode="decimal" value={quantity} onChange={(event) => setQuantity(event.target.value)} /></label>
              </div>
              <button className="verify-form__submit" type="submit" disabled={!validQuote || !validQuantity}>Check price</button>
              <p className="verify-form__note">Compared with an illustrative wholesale reference and sample 25% markup.</p>
            </form>
            <section className="panel recent-checks" aria-labelledby="recent-checks-title">
              <h2 id="recent-checks-title">Recent checks</h2>
              <ul>{recentChecks.map((check, index) => <li key={`${check.name}-${index}`}><span><strong>{check.name}</strong><span className="recent-checks__price"> · Rs {money(check.quote)}/kg</span></span><span className={`recent-checks__status is-${check.status.toLowerCase().replace(' ', '-')}`}>{check.status}</span></li>)}</ul>
            </section>
          </aside>

          <section className={`panel verify-result is-${status}`} aria-live="polite" aria-label="Deal comparison result">
            <div className="verify-result__top"><div><span className="verify-result__status">{status === 'waiting' ? 'Add a quote' : status === 'fair' ? 'Fair' : status === 'high' ? 'Above fair range' : 'Suspicious'}</span><h2>{status === 'waiting' ? 'Your comparison is ready' : status === 'fair' ? 'This quote is within the sample fair range' : status === 'high' ? `Rs ${money(difference)} is above the fair estimate` : `Rs ${money(difference)} is above the fair estimate`}</h2><p>{validQuote ? status === 'fair' ? 'The quoted rate sits below the illustrative fair upper estimate.' : `The quote is Rs ${money(difference)} per kg above the illustrative fair upper estimate.` : 'Enter a quote on the left to compare it with the selected produce.'}</p></div></div>

            <div className="verify-range">
              <div className="verify-range__labels"><span>Wholesale reference</span><strong>Your quote</strong></div>
              <div className="verify-range__track" role="img" aria-label={validQuote ? `Quote Rs ${money(quote)} per kg. Wholesale reference Rs ${money(commodity.wholesale)}. Sample fair upper estimate Rs ${money(fairLimit)}.` : 'Enter a quote to see its position.'}>
                <span className="verify-range__wholesale" style={{ width: `${wholesalePosition}%` }} />
                <span className="verify-range__fair" style={{ left: `${wholesalePosition}%`, width: `${Math.max(0, fairPosition - wholesalePosition)}%` }} />
                <span className="verify-range__caution" style={{ left: `${fairPosition}%`, width: `${Math.max(0, suspiciousPosition - fairPosition)}%` }} />
                <span className="verify-range__risk" style={{ left: `${suspiciousPosition}%`, width: `${Math.max(0, 100 - suspiciousPosition)}%` }} />
                {validQuote && <span className="verify-range__marker" style={{ left: `${markerPosition}%` }} />}
              </div>
              <div className="verify-range__scale"><span>Rs {commodity.wholesale} wholesale</span><span>Rs {money(fairLimit)} sample fair limit</span><span>Rs {money(suspiciousLimit)} high</span><span>per kg</span></div>
              <div className="verify-range__legend"><span><i className="is-wholesale" />Wholesale Rs {commodity.wholesale}</span><span><i className="is-fair" />Sample markup Rs {money(fairLimit - commodity.wholesale)}</span><span><i className="is-high" />Above fair estimate</span></div>
            </div>

            <dl className="verify-result__details"><div><dt>Kalimati wholesale reference</dt><dd>Rs {commodity.wholesale} / kg</dd></div><div><dt>Usual retail markup</dt><dd>25% sample estimate</dd></div><div><dt>Sample fair upper limit</dt><dd>Rs {money(fairLimit)} / kg</dd></div></dl>
            <div className="verify-result__total"><p>For {validQuantity ? money(amount) : '—'} kg, the sample fair total is Rs {validQuantity ? money(fairTotal) : '—'}{validQuote && validQuantity && extraTotal > 0 ? `, so this quote costs Rs ${money(extraTotal)} more.` : '.'}</p>{validQuote && user?.role === 'consumer' && <button type="button" onClick={logClaim}>Log as claim</button>}</div>
            <p className="verify-result__disclaimer">Sample estimate only. Actual prices and retail markups vary by seller, quality, and location.</p>
          </section>
        </div>
      </main>
    </div>
  )
}
