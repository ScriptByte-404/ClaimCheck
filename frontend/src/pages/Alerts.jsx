import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Brand from '../components/Brand'
import AdminNotices from '../components/AdminNotices'
import NoticeBoard from '../components/NoticeBoard'
import { useAuth } from '../context/AuthContext'

const commodities = [
  { name: 'Tomato (Big)', price: 58 },
  { name: 'Cabbage', price: 35 },
  { name: 'Cauliflower', price: 56 },
  { name: 'Brinjal', price: 60 },
  { name: 'Carrot', price: 65 },
  { name: 'Red Potato', price: 46 },
]
const storageKey = 'claimcheck-price-alerts'

function readAlerts() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

function formatDate(value) {
  return new Date(value).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function Alerts() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [alerts, setAlerts] = useState(readAlerts)
  const [commodityName, setCommodityName] = useState(commodities[0].name)
  const [targetPrice, setTargetPrice] = useState('')
  const [condition, setCondition] = useState('below')
  const [message, setMessage] = useState('')
  const [query, setQuery] = useState('')
  const currentCommodity = commodities.find((item) => item.name === commodityName) || commodities[0]
  const visibleAlerts = useMemo(() => alerts.filter((item) => item.commodity.toLowerCase().includes(query.toLowerCase())), [alerts, query])
  const displayName = user?.name || user?.email?.split('@')[0] || 'Account'

  function save(nextAlerts) {
    setAlerts(nextAlerts)
    localStorage.setItem(storageKey, JSON.stringify(nextAlerts))
  }

  function addAlert(event) {
    event.preventDefault()
    const price = Number(targetPrice)
    if (!Number.isFinite(price) || price <= 0) return
    const next = [{ id: globalThis.crypto?.randomUUID?.() || String(Date.now()), commodity: commodityName, condition, target: price, createdAt: new Date().toISOString() }, ...alerts]
    save(next)
    setMessage('Alert saved for ' + commodityName + ' at Rs ' + price + '/kg.')
    setTargetPrice('')
  }

  function removeAlert(id) {
    save(alerts.filter((item) => item.id !== id))
    setMessage('Price alert removed.')
  }

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  return (
    <div className="dashboard alerts-page">
      <header className="dashboard-header">
        <div className="dashboard-brand-nav"><Brand /><nav className="dashboard-nav" aria-label="Main navigation">
          <Link to="/dashboard">Dashboard</Link><Link to="/verify-deal">Verify deal</Link><Link to="/watchlist">Watchlist</Link><Link className="is-active" to="/alerts" aria-current="page">Alerts</Link>
        </nav></div>
        <div className="dashboard-user"><Link className="dashboard-avatar-link" to="/profile" aria-label="Open profile">{user?.profile_picture ? <img className="dashboard-avatar" src={user.profile_picture} alt="" /> : <span className="dashboard-avatar" aria-hidden="true">{displayName.slice(0, 2).toUpperCase()}</span>}</Link><Link className="dashboard-user-name" to="/profile">{displayName}</Link><span className="dashboard-role">{user?.role || 'consumer'}</span><button className="dashboard-logout" type="button" onClick={handleLogout}>Log out</button></div>
      </header>
      <main className="dashboard-main alerts-main">
        <div className="dashboard-title-row alerts-heading"><div><h1>Price alerts</h1><p>Set a target and keep track of the prices that matter to you.</p></div><Link className="watchlist-alert-link" to="/watchlist">View watchlist <span aria-hidden="true">→</span></Link></div>
        {user?.role === 'admin' && <AdminNotices />}
        {user?.role !== 'admin' && <NoticeBoard />}
        <div className="alerts-layout">
          <section className="panel alert-create" aria-labelledby="create-alert-title">
            <div className="alerts-section-heading"><span className="alerts-icon" aria-hidden="true">⌁</span><div><h2 id="create-alert-title">Create an alert</h2><p>Choose a produce item and the price you want to watch.</p></div></div>
            <form onSubmit={addAlert}>
              <label htmlFor="alert-commodity">Commodity</label>
              <select id="alert-commodity" value={commodityName} onChange={(event) => setCommodityName(event.target.value)}>{commodities.map((item) => <option key={item.name}>{item.name}</option>)}</select>
              <p className="alert-market-hint">Sample market reference: <strong>Rs {currentCommodity.price}/kg</strong></p>
              <fieldset className="alert-condition-picker"><legend>Notify me when the price</legend><label className={condition === 'below' ? 'is-selected' : ''}><input type="radio" name="alert-condition" value="below" checked={condition === 'below'} onChange={() => setCondition('below')} />Falls to or below</label><label className={condition === 'above' ? 'is-selected' : ''}><input type="radio" name="alert-condition" value="above" checked={condition === 'above'} onChange={() => setCondition('above')} />Rises to or above</label></fieldset>
              <label htmlFor="alert-target">Target price <span>(Rs per kg)</span></label>
              <div className="alert-target-field"><span aria-hidden="true">Rs</span><input id="alert-target" type="number" min="0.01" step="0.01" inputMode="decimal" placeholder="e.g. 50" value={targetPrice} onChange={(event) => setTargetPrice(event.target.value)} required /><span className="alert-target-unit">/ kg</span></div>
              <button className="alert-create-submit" type="submit">Create price alert</button>
              <p className="alert-form-footnote">Alerts are saved in this browser. Sample market prices are illustrative, not live quotes.</p>
            </form>
          </section>
          <section className="panel alerts-list-panel" aria-labelledby="active-alerts-title">
            <div className="alerts-list-heading"><div><h2 id="active-alerts-title">Your alerts</h2><p>Manage the price targets you are following.</p></div><span className="watchlist-count">{alerts.length} active</span></div>
            <label className="commodity-search alerts-search"><span className="visually-hidden">Search alerts by commodity</span><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" /><path d="m13 13 4 4" /></svg><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search alerts" /></label>
            {message && <p className="alerts-status-message" role="status">{message}</p>}
            {visibleAlerts.length ? <ul className="alerts-list">{visibleAlerts.map((item) => <li key={item.id}><span className="alerts-list__symbol" aria-hidden="true">{item.commodity.charAt(0)}</span><div className="alerts-list__details"><strong>{item.commodity}</strong><span>Notify when price {item.condition === 'below' ? 'falls to or below' : 'rises to or above'} <b>Rs {item.target}/kg</b></span><small>Created {formatDate(item.createdAt)}</small></div><span className={'alerts-list__direction ' + item.condition}>{item.condition === 'below' ? '↓' : '↑'} {item.condition === 'below' ? 'At or below' : 'At or above'}</span><button className="watchlist-remove" type="button" onClick={() => removeAlert(item.id)} aria-label={'Remove alert for ' + item.commodity} title="Remove alert">×</button></li>)}</ul> : <div className="alerts-empty"><span className="alerts-empty__icon" aria-hidden="true">⌁</span><h3>{query ? 'No alerts found' : 'No price alerts yet'}</h3><p>{query ? 'Try another commodity name.' : 'Create an alert to keep a price target close at hand.'}</p>{query && <button type="button" onClick={() => setQuery('')}>Clear search</button>}</div>}
            <p className="alerts-disclaimer">This page stores alert rules locally and does not send background notifications.</p>
          </section>
        </div>
      </main>
    </div>
  )
}
