import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Brand from '../components/Brand'
import { useAuth } from '../context/AuthContext'

const initialItems = [
  { name: 'Tomato (Big)', market: 'Kalimati', price: 58, change: -3, low: 52, high: 64, points: [62, 60, 63, 57, 58] },
  { name: 'Cabbage', market: 'Kalimati', price: 35, change: -1, low: 30, high: 40, points: [36, 37, 35, 34, 35] },
  { name: 'Cauliflower', market: 'Kalimati', price: 56, change: 2, low: 50, high: 61, points: [53, 54, 55, 54, 56] },
  { name: 'Brinjal', market: 'Kalimati', price: 60, change: 1, low: 55, high: 65, points: [58, 57, 59, 59, 60] },
  { name: 'Carrot', market: 'Kalimati', price: 65, change: -1, low: 60, high: 70, points: [67, 65, 64, 66, 65] },
  { name: 'Red Potato', market: 'Kalimati', price: 46, change: -1, low: 42, high: 50, points: [48, 47, 45, 47, 46] },
]

function Trend({ points, change }) {
  const low = Math.min(...points)
  const high = Math.max(...points)
  const path = points.map((value, index) => {
    const x = (index / (points.length - 1)) * 64
    const y = 25 - ((value - low) / (high - low || 1)) * 20
    return `${index ? 'L' : 'M'}${x},${y}`
  }).join(' ')
  return <svg className={`watchlist-trend${change > 0 ? ' is-up' : ''}`} viewBox="0 0 64 30" role="img" aria-label={`Five-day trend ${change > 0 ? 'up' : change < 0 ? 'down' : 'steady'}`}><path d={path} /></svg>
}

export default function Watchlist() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [items, setItems] = useState(initialItems)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('name')
  const visibleItems = useMemo(() => items.filter((item) => item.name.toLowerCase().includes(query.toLowerCase())).sort((a, b) => sort === 'price' ? a.price - b.price : a.name.localeCompare(b.name)), [items, query, sort])
  const displayName = user?.name || user?.email?.split('@')[0] || 'Account'

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  return (
    <div className="dashboard watchlist-page">
      <header className="dashboard-header">
        <div className="dashboard-brand-nav"><Brand /><nav className="dashboard-nav" aria-label="Main navigation">
          <Link to="/dashboard">Dashboard</Link><Link to="/verify-deal">Verify deal</Link><Link className="is-active" to="/watchlist" aria-current="page">Watchlist</Link><Link to="/alerts">Alerts</Link>
        </nav></div>
        <div className="dashboard-user"><Link className="dashboard-avatar-link" to="/profile" aria-label="Open profile">{user?.profile_picture ? <img className="dashboard-avatar" src={user.profile_picture} alt="" /> : <span className="dashboard-avatar" aria-hidden="true">{displayName.slice(0, 2).toUpperCase()}</span>}</Link><Link className="dashboard-user-name" to="/profile">{displayName}</Link><span className="dashboard-role">{user?.role || 'consumer'}</span><button className="dashboard-logout" type="button" onClick={handleLogout}>Log out</button></div>
      </header>
      <main className="dashboard-main watchlist-main">
        <div className="dashboard-title-row watchlist-heading"><div><h1>Your watchlist</h1><p>Keep an eye on produce prices at a glance.</p></div><Link className="watchlist-alert-link" to="/dashboard#price-alert">Set a price alert <span aria-hidden="true">→</span></Link></div>
        <section className="panel watchlist-panel" aria-labelledby="watchlist-table-title">
          <div className="watchlist-panel__head"><div><h2 id="watchlist-table-title">Tracked commodities</h2><p>Illustrative Kalimati wholesale references · Rs per kg</p></div><span className="watchlist-count">{items.length} items</span></div>
          <div className="watchlist-tools"><label className="commodity-search"><span className="visually-hidden">Search your watchlist</span><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" /><path d="m13 13 4 4" /></svg><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a commodity" /></label><label className="watchlist-sort">Sort by<select value={sort} onChange={(event) => setSort(event.target.value)}><option value="name">Name</option><option value="price">Price</option></select></label></div>
          <div className="watchlist-table-scroll"><table className="watchlist-table"><thead><tr><th scope="col">Commodity</th><th scope="col">Today</th><th scope="col">Change</th><th scope="col">5-day trend</th><th scope="col">Usual range</th><th scope="col"><span className="visually-hidden">Actions</span></th></tr></thead><tbody>
            {visibleItems.map((item) => <tr key={item.name}><th scope="row"><span className="watchlist-commodity-mark" aria-hidden="true">{item.name.charAt(0)}</span><span>{item.name}<small>{item.market} market</small></span></th><td className="watchlist-price">Rs {item.price}</td><td><span className={`watchlist-change ${item.change > 0 ? 'is-up' : 'is-down'}`}>{item.change > 0 ? '+' : '−'}Rs {Math.abs(item.change)} <span>today</span></span></td><td><Trend points={item.points} change={item.change} /></td><td><span className="watchlist-range"><i style={{ left: `${((item.price - item.low) / (item.high - item.low)) * 100}%` }} /></span><small className="watchlist-range-caption">Rs {item.low} – {item.high}</small></td><td><button className="watchlist-remove" type="button" onClick={() => setItems((current) => current.filter((entry) => entry.name !== item.name))} aria-label={`Remove ${item.name} from watchlist`} title="Remove from watchlist">×</button></td></tr>)}
            {visibleItems.length === 0 && <tr><td className="watchlist-empty" colSpan="6">{items.length ? 'No commodities match your search.' : 'Your watchlist is empty.'}</td></tr>}
          </tbody></table></div>
          <p className="watchlist-note">Prices are sample references, not live market quotes. Check with local sellers for current rates.</p>
        </section>
      </main>
    </div>
  )
}
