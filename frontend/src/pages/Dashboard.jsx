import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Brand from '../components/Brand'
import { useAuth } from '../context/AuthContext'

const commodities = [
  {
    name: 'Tomato (Big)',
    min: 52,
    max: 64,
    average: 58,
    monthAverage: 59,
    change: '-Rs 3',
    changeNote: 'Down 4.9%',
    status: '1 spike',
    statusNote: 'Flagged 3 days ago',
    values: [52, 54, 53, 55, 57, 56, 58, 60, 59, 57, 55, 54, 56, 59, 61, 63, 62, 59, 58, 57, 84, 66, 61, 58],
  },
  {
    name: 'Cabbage',
    min: 30,
    max: 40,
    average: 35,
    monthAverage: 36,
    change: '-Rs 1',
    changeNote: 'Down 2.8%',
    status: 'Stable',
    statusNote: 'Within typical range',
    values: [37, 36, 35, 36, 34, 33, 35, 36, 34, 35, 37, 36, 35, 34, 36, 37, 36, 35, 34, 35, 34, 33, 33, 33],
  },
  {
    name: 'Cauliflower',
    min: 50,
    max: 61,
    average: 56,
    monthAverage: 55,
    change: '+Rs 2',
    changeNote: 'Up 3.7%',
    status: 'Stable',
    statusNote: 'Within typical range',
    values: [51, 53, 52, 54, 53, 55, 56, 54, 55, 57, 56, 58, 57, 56, 59, 58, 60, 58, 57, 59, 56, 57, 55, 56],
  },
  {
    name: 'Brinjal',
    min: 55,
    max: 65,
    average: 60,
    monthAverage: 59,
    change: '+Rs 1',
    changeNote: 'Up 1.7%',
    status: 'Stable',
    statusNote: 'Within typical range',
    values: [56, 58, 57, 59, 60, 58, 61, 62, 60, 59, 58, 61, 63, 62, 61, 64, 62, 60, 61, 63, 61, 60, 59, 60],
  },
  {
    name: 'Carrot',
    min: 60,
    max: 70,
    average: 65,
    monthAverage: 64,
    change: '-Rs 1',
    changeNote: 'Down 1.5%',
    status: 'Stable',
    statusNote: 'Within typical range',
    values: [69, 68, 67, 66, 65, 66, 64, 65, 63, 64, 66, 65, 64, 63, 64, 65, 64, 63, 62, 63, 62, 61, 61, 61],
  },
]

const ranges = ['30 days', '90 days', '365 days']
const chart = { left: 44, right: 622, top: 21, bottom: 258, min: 40, max: 90 }

function pointFor(value, index, length) {
  const x = chart.left + (index * (chart.right - chart.left)) / (length - 1)
  const y = chart.bottom - ((value - chart.min) / (chart.max - chart.min)) * (chart.bottom - chart.top)
  return [x, y]
}

function linePath(values) {
  return values.map((value, index) => {
    const [x, y] = pointFor(value, index, values.length)
    return `${index ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`
  }).join(' ')
}

function bandPath(values) {
  const upper = values.map((value, index) => pointFor(Math.min(value + 7, chart.max), index, values.length))
  const lower = values.map((value, index) => pointFor(Math.max(value - 7, chart.min), index, values.length)).reverse()
  return [...upper, ...lower].map(([x, y], index) => `${index ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ') + ' Z'
}

function Sparkline({ values }) {
  const low = Math.min(...values)
  const high = Math.max(...values)
  const points = values.map((value, index) => {
    const x = (index * 52) / (values.length - 1)
    const y = 16 - ((value - low) / (high - low || 1)) * 13
    return `${index ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`
  }).join(' ')

  return (
    <svg className={`sparkline${values[values.length - 1] > values[0] ? ' sparkline--up' : ''}`} viewBox="0 0 54 19" aria-hidden="true">
      <path d={points} />
    </svg>
  )
}

function PriceChart({ commodity, range }) {
  const line = linePath(commodity.values)
  const band = bandPath(commodity.values)
  const averageY = pointFor(commodity.monthAverage, 0, commodity.values.length)[1]
  const today = pointFor(commodity.values[commodity.values.length - 1], commodity.values.length - 1, commodity.values.length)
  const spikeIndex = commodity.name === 'Tomato (Big)' ? 20 : -1
  const spike = spikeIndex >= 0 ? pointFor(commodity.values[spikeIndex], spikeIndex, commodity.values.length) : null
  const startLabel = range === '30 days' ? '30 days ago' : range === '90 days' ? '90 days ago' : '365 days ago'
  const middleLabel = range === '30 days' ? '20 days ago' : range === '90 days' ? '60 days ago' : '240 days ago'
  const nearLabel = range === '30 days' ? '10 days ago' : range === '90 days' ? '30 days ago' : '120 days ago'

  return (
    <svg className="price-chart" viewBox="0 0 650 300" role="img" aria-label={`${commodity.name} wholesale price history`}>
      {[90, 80, 70, 60, 50, 40].map((value) => {
        const y = pointFor(value, 0, commodity.values.length)[1]
        return (
          <g key={value}>
            <line className="chart-grid" x1={chart.left} y1={y} x2={chart.right} y2={y} />
            <text className="chart-axis-label" x="34" y={y + 3} textAnchor="end">{value}</text>
          </g>
        )
      })}
      <path className="chart-band" d={band} />
      <line className="chart-average" x1={chart.left} y1={averageY} x2={chart.right} y2={averageY} />
      <text className="chart-axis-label" x={chart.left + 5} y={averageY - 5}>30-day average Rs {commodity.monthAverage}</text>
      <path className="chart-line" d={line} />
      {spike && (
        <>
          <circle className="chart-spike" cx={spike[0]} cy={spike[1]} r="6" />
          <rect className="chart-callout" x={spike[0] - 78} y={spike[1] - 2} width="67" height="19" rx="9" />
          <text className="chart-callout-text" x={spike[0] - 44} y={spike[1] + 11} textAnchor="middle">Spike: Rs 84</text>
        </>
      )}
      <line x1={today[0]} y1={today[1]} x2={today[0]} y2={chart.bottom + 5} stroke="#7ab293" strokeDasharray="2 3" />
      <circle className="chart-point" cx={today[0]} cy={today[1]} r="5" />
      <rect className="chart-today" x={today[0] - 124} y={today[1] + 36} width="124" height="41" rx="9" />
      <text className="chart-axis-label" x={today[0] - 112} y={today[1] + 52}>Today</text>
      <text className="chart-axis-label" x={today[0] - 112} y={today[1] + 68} fontWeight="700">Rs {commodity.average} ({commodity.min} to {commodity.max})</text>
      <text className="chart-date-label" x={chart.left} y="282">{startLabel}</text>
      <text className="chart-date-label" x="235" y="282" textAnchor="middle">{middleLabel}</text>
      <text className="chart-date-label" x="430" y="282" textAnchor="middle">{nearLabel}</text>
      <text className="chart-date-label" x={chart.right} y="282" textAnchor="end">Today</text>
    </svg>
  )
}

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [selectedName, setSelectedName] = useState(commodities[0].name)
  const [range, setRange] = useState('90 days')
  const [targetPrice, setTargetPrice] = useState('50')
  const [alertMessage, setAlertMessage] = useState('')
  const selectedCommodity = useMemo(
    () => commodities.find((commodity) => commodity.name === selectedName) || commodities[0],
    [selectedName],
  )

  const displayName = user?.name || user?.email?.split('@')[0] || 'Shopper'
  const initials = displayName.slice(0, 2).toUpperCase()
  const role = user?.role || 'consumer'

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  const handleAlertSubmit = (event) => {
    event.preventDefault()
    const price = Number(targetPrice)
    if (!Number.isFinite(price) || price <= 0) {
      setAlertMessage('Enter a price greater than zero.')
      return
    }
    setAlertMessage(`Price alert set for ${selectedCommodity.name} at Rs ${price}.`)
  }

  return (
    <div className="dashboard" id="dashboard">
      <header className="dashboard-header">
        <div className="dashboard-brand-nav">
          <Brand />
          <nav className="dashboard-nav" aria-label="Main navigation">
            <a className="is-active" href="#dashboard">Dashboard</a>
            <a href="#price-history">Verify deal</a>
            <a href="#today-prices">Watchlist</a>
            <a href="#price-alert">Alerts</a>
          </nav>
        </div>
        <div className="dashboard-user">
          <span className="dashboard-avatar" aria-hidden="true">{initials}</span>
          <span>{displayName}</span>
          <span className="dashboard-role">{role[0].toUpperCase() + role.slice(1)}</span>
          <button className="dashboard-logout" type="button" onClick={handleLogout}>Log out</button>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-title-row">
          <div>
            <h1>Price history</h1>
            <p>Kalimati wholesale average, Rs per kg</p>
          </div>
          <div className="dashboard-controls">
            <label className="visually-hidden" htmlFor="commodity-select">Choose a commodity</label>
            <select
              className="commodity-select"
              id="commodity-select"
              value={selectedName}
              onChange={(event) => setSelectedName(event.target.value)}
            >
              {commodities.map((commodity) => (
                <option key={commodity.name} value={commodity.name}>{commodity.name}</option>
              ))}
            </select>
            <div className="range-switch" role="group" aria-label="Price history range">
              {ranges.map((item) => (
                <button
                  className={range === item ? 'active' : ''}
                  key={item}
                  type="button"
                  aria-pressed={range === item}
                  onClick={() => setRange(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        <section className="stats-grid" aria-label={`${selectedCommodity.name} price summary`}>
          <article className="stat-card">
            <span className="stat-card__label">Today&apos;s average</span>
            <strong className="stat-card__value">Rs {selectedCommodity.average}</strong>
            <span className="stat-card__note stat-card__note--positive">Min {selectedCommodity.min}, max {selectedCommodity.max}</span>
          </article>
          <article className="stat-card">
            <span className="stat-card__label">30-day average</span>
            <strong className="stat-card__value">Rs {selectedCommodity.monthAverage}</strong>
            <span className="stat-card__note">Typical range {selectedCommodity.min - 4} to {selectedCommodity.max + 6}</span>
          </article>
          <article className="stat-card">
            <span className="stat-card__label">Change since yesterday</span>
            <strong className="stat-card__value">{selectedCommodity.change}</strong>
            <span className="stat-card__note stat-card__note--positive">{selectedCommodity.changeNote}</span>
          </article>
          <article className="stat-card">
            <span className="stat-card__label">Price status</span>
            <strong className={`stat-card__value${selectedCommodity.status === '1 spike' ? ' stat-card__value--alert' : ''}`}>
              {selectedCommodity.status}
            </strong>
            <span className="stat-card__note">{selectedCommodity.statusNote}</span>
          </article>
        </section>

        <div className="dashboard-content-grid">
          <section className="panel chart-panel" id="price-history">
            <div className="chart-panel__head">
              <h2>{selectedCommodity.name} price trend</h2>
              <span>{range}</span>
            </div>
            <PriceChart commodity={selectedCommodity} range={range} />
            <div className="chart-legend" aria-label="Chart legend">
              <span><i />Daily average</span>
              <span><i className="legend-band" />Min to max band</span>
              <span><i className="legend-average" />30-day average</span>
              <span><i className="legend-spike" />Flagged spike</span>
            </div>
          </section>

          <aside className="dashboard-side">
            <section className="panel prices-panel" id="today-prices">
              <h2>Today&apos;s prices</h2>
              <table className="prices-table">
                <thead>
                  <tr>
                    <th scope="col">Commodity</th>
                    <th scope="col">Min</th>
                    <th scope="col">Max</th>
                    <th scope="col">Avg</th>
                    <th scope="col">7 days</th>
                  </tr>
                </thead>
                <tbody>
                  {commodities.map((commodity) => (
                    <tr key={commodity.name} onClick={() => setSelectedName(commodity.name)}>
                      <td>{commodity.name}</td>
                      <td>{commodity.min}</td>
                      <td>{commodity.max}</td>
                      <td>{commodity.average}</td>
                      <td><Sparkline values={commodity.values.slice(-7)} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section className="panel alert-panel" id="price-alert">
              <h2>Price alert</h2>
              <p>Tell me when {selectedCommodity.name.toLowerCase()} drops to</p>
              <form className="alert-form" onSubmit={handleAlertSubmit}>
                <label className="alert-input-wrap">
                  <span>Rs</span>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    aria-label="Alert target price in rupees"
                    value={targetPrice}
                    onChange={(event) => setTargetPrice(event.target.value)}
                  />
                </label>
                <button type="submit">Watch</button>
              </form>
              {alertMessage && <p className="alert-confirmation" role="status">{alertMessage}</p>}
            </section>
          </aside>
        </div>
      </main>
    </div>
  )
}
