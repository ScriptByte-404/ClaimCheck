import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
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
  {
    name: 'Red Potato', min: 42, max: 50, average: 46, monthAverage: 47, change: '-Rs 1', changeNote: 'Down 2.1%', status: 'Stable', statusNote: 'Within typical range',
    values: [48, 46, 49, 44, 47, 45, 43, 48, 46, 46, 45, 47, 48, 44, 43, 46, 49, 47, 45, 46, 44, 47, 45, 46],
  },
  {
    name: 'Onion Dry (Indian)', min: 62, max: 74, average: 68, monthAverage: 66, change: '+Rs 2', changeNote: 'Up 3.0%', status: 'Stable', statusNote: 'Within typical range',
    values: [65, 68, 66, 70, 73, 71, 69, 67, 68, 68, 65, 67, 69, 64, 66, 70, 72, 68, 69, 71, 67, 66, 68, 68],
  },
  {
    name: 'Cauliflower (Local)', min: 50, max: 61, average: 56, monthAverage: 55, change: '+Rs 1', changeNote: 'Up 1.8%', status: 'Stable', statusNote: 'Within typical range',
    values: [49, 52, 51, 55, 53, 57, 55, 59, 55, 56, 52, 54, 57, 53, 55, 58, 60, 56, 57, 59, 55, 54, 56, 56],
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

function areaPath(values) {
  const points = values.map((value, index) => pointFor(value, index, values.length))
  return `M${chart.left},${chart.bottom} ${points.map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`).join(' ')} L${chart.right},${chart.bottom} Z`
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
  const [hoverIndex, setHoverIndex] = useState(null)
  const line = linePath(commodity.values)
  const band = bandPath(commodity.values)
  const area = areaPath(commodity.values)
  const averageY = pointFor(commodity.monthAverage, 0, commodity.values.length)[1]
  const today = pointFor(commodity.values[commodity.values.length - 1], commodity.values.length - 1, commodity.values.length)
  const spikeIndex = commodity.name === 'Tomato (Big)' ? 20 : -1
  const spike = spikeIndex >= 0 ? pointFor(commodity.values[spikeIndex], spikeIndex, commodity.values.length) : null
  const startLabel = range === '30 days' ? '30 days ago' : range === '90 days' ? '90 days ago' : '365 days ago'
  const middleLabel = range === '30 days' ? '20 days ago' : range === '90 days' ? '60 days ago' : '240 days ago'
  const nearLabel = range === '30 days' ? '10 days ago' : range === '90 days' ? '30 days ago' : '120 days ago'
  const hoveredPoint = hoverIndex === null ? null : pointFor(commodity.values[hoverIndex], hoverIndex, commodity.values.length)
  const tooltipX = hoveredPoint ? Math.max(10, Math.min(492, hoveredPoint[0] - 74)) : 0
  const hoveredDays = hoverIndex === commodity.values.length - 1 ? 0 : Math.round((commodity.values.length - 1 - hoverIndex) * Number.parseInt(range, 10) / (commodity.values.length - 1))
  const hoveredAverage = hoverIndex === null ? null : commodity.values[hoverIndex]
  const hoveredMin = hoveredAverage === null ? null : Math.max(chart.min, hoveredAverage - 7)
  const hoveredMax = hoveredAverage === null ? null : Math.min(chart.max, hoveredAverage + 7)
  const hoveredDate = hoveredDays === 0 ? 'Today' : new Date(Date.now() - hoveredDays * 86400000).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
  const moveHover = (clientX, element) => {
    const bounds = element.getBoundingClientRect()
    const x = ((clientX - bounds.left) / bounds.width) * 650
    const index = Math.round(((x - chart.left) / (chart.right - chart.left)) * (commodity.values.length - 1))
    setHoverIndex(Math.max(0, Math.min(commodity.values.length - 1, index)))
  }

  return (
    <svg className="price-chart" viewBox="0 0 650 300" role="img" aria-label={`${commodity.name} wholesale price history. Focus and use the left or right arrow keys to inspect prices.`} tabIndex={0} onPointerMove={(event) => moveHover(event.clientX, event.currentTarget)} onPointerLeave={() => setHoverIndex(null)} onFocus={(event) => moveHover(event.currentTarget.getBoundingClientRect().left + event.currentTarget.getBoundingClientRect().width / 2, event.currentTarget)} onKeyDown={(event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault()
        setHoverIndex((current) => Math.max(0, Math.min(commodity.values.length - 1, (current ?? commodity.values.length - 1) + (event.key === 'ArrowRight' ? 1 : -1))))
      } else if (event.key === 'Escape') setHoverIndex(null)
    }}>
      <defs>
        <linearGradient id="price-area-gradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(23, 107, 67, 0.14)" />
          <stop offset="100%" stopColor="rgba(23, 107, 67, 0)" />
        </linearGradient>
      </defs>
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
      <path className="chart-area" d={area} />
      <line className="chart-average" x1={chart.left} y1={averageY} x2={chart.right} y2={averageY} />
      <rect className="chart-label-bg" x={chart.left + 5} y={averageY - 24} width="147" height="19" rx="5" />
      <text className="chart-average-label currency-value" x={chart.left + 11} y={averageY - 10}>30-day average Rs {commodity.monthAverage}</text>
      <path className="chart-line" d={line} />
      {spike && <line className="chart-spike-guide" x1={spike[0]} y1={chart.top} x2={spike[0]} y2={chart.bottom} />}
      {hoveredPoint && (
        <g className="chart-hover" pointerEvents="none">
          <line x1={hoveredPoint[0]} y1={chart.top} x2={hoveredPoint[0]} y2={chart.bottom} />
          <line className="chart-hover__horizontal" x1={chart.left} y1={hoveredPoint[1]} x2={chart.right} y2={hoveredPoint[1]} />
          <circle cx={hoveredPoint[0]} cy={hoveredPoint[1]} r="5" />
          <rect x={tooltipX} y={chart.top + 8} width="148" height="78" rx="8" />
          <text x={tooltipX + 10} y={chart.top + 24}>{hoveredDate}</text>
          <text x={tooltipX + 10} y={chart.top + 41}>Average · Rs {hoveredAverage}</text>
          <text x={tooltipX + 10} y={chart.top + 57}>Minimum · Rs {hoveredMin}</text>
          <text x={tooltipX + 10} y={chart.top + 73}>Maximum · Rs {hoveredMax}</text>
        </g>
      )}
      {spike && (
        <>
          <circle className="chart-spike" cx={spike[0]} cy={spike[1]} r="6" />
          <rect className="chart-callout" x={spike[0] - 88} y={spike[1] - 5} width="78" height="24" rx="12" />
          <text className="chart-callout-text currency-value" x={spike[0] - 49} y={spike[1] + 11} textAnchor="middle">Spike: Rs 84</text>
        </>
      )}
      <line x1={today[0]} y1={today[1]} x2={today[0]} y2={chart.bottom + 5} stroke="#7ab293" strokeDasharray="2 3" />
      <circle className="chart-point" cx={today[0]} cy={today[1]} r="5" />
      <rect className="chart-today" x={Math.max(chart.left + 4, today[0] - 132)} y={Math.max(chart.top + 4, today[1] - 36)} width="124" height="23" rx="7" />
      <text className="chart-today-text currency-value" x={Math.max(chart.left + 4, today[0] - 132) + 62} y={Math.max(chart.top + 4, today[1] - 36) + 15} textAnchor="middle">Today · Rs {commodity.average}</text>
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
  const location = useLocation()
  const [selectedName, setSelectedName] = useState(location.state?.commodity || commodities[0].name)
  const [range, setRange] = useState('90 days')
  const [targetPrice, setTargetPrice] = useState('50')
  const [quotedPrice, setQuotedPrice] = useState('')
  const [commoditySearch, setCommoditySearch] = useState('')
  const [alertMessage, setAlertMessage] = useState('')
  const selectedCommodity = useMemo(
    () => commodities.find((commodity) => commodity.name === selectedName) || commodities[0],
    [selectedName],
  )
  const changeIsNegative = selectedCommodity.change.startsWith('-')
  const changeAmount = Number.parseInt(selectedCommodity.change.replace(/[^0-9]/g, ''), 10)
  const yesterdayAverage = selectedCommodity.average + (changeIsNegative ? changeAmount : -changeAmount)
  const monthDifference = selectedCommodity.monthAverage - selectedCommodity.average
  const quotedValue = Number(quotedPrice)
  const hasQuote = quotedPrice !== '' && Number.isFinite(quotedValue) && quotedValue >= 0
  const quoteWithinRange = hasQuote && quotedValue >= selectedCommodity.min && quotedValue <= selectedCommodity.max
  const visibleCommodities = commodities.filter((commodity) => commodity.name.toLowerCase().includes(commoditySearch.trim().toLowerCase()))
  const dailyPercent = yesterdayAverage ? Math.abs((changeAmount / yesterdayAverage) * 100).toFixed(1) : '0.0'

  const displayName = user?.name || user?.email?.split('@')[0] || 'Shopper'
  const initials = displayName.slice(0, 2).toUpperCase()
  const role = user?.role || 'consumer'
  const selectCommodity = (name) => {
    const next = commodities.find((commodity) => commodity.name === name)
    if (!next) return
    setSelectedName(next.name)
    setTargetPrice(String(Math.round(next.average * 0.95)))
    setAlertMessage('')
  }
  const logQuoteAsClaim = () => {
    const difference = quotedValue - selectedCommodity.average
    const percentage = ((difference / selectedCommodity.average) * 100).toFixed(1)
    navigate('/claims', { state: { claimDraft: {
      crop: selectedCommodity.name,
      description: `Vendor quote: Rs ${quotedValue}/kg. Kalimati average: Rs ${selectedCommodity.average}/kg (${difference >= 0 ? 'Rs ' + difference.toFixed(2) + ' / ' + percentage + '% above' : 'Rs ' + Math.abs(difference).toFixed(2) + ' / ' + Math.abs(Number(percentage)) + '% below'} average).`,
      amount: String(quotedValue),
    } } })
  }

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
            <a href="/claims">Claims</a>
            <Link to="/verify-deal">Verify deal</Link>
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

        <section className="price-overview" aria-label={`${selectedCommodity.name} price summary`}>
          <article className="stat-card overview-kpi overview-kpi--lead">
            <span className="stat-card__label">Today&apos;s average <span>· Rs/kg</span></span>
            <strong className="overview-kpi__value currency-value">Rs {selectedCommodity.average}</strong>
            <div className="spread-visual" aria-label={`Today's range: minimum Rs ${selectedCommodity.min}, average Rs ${selectedCommodity.average}, maximum Rs ${selectedCommodity.max}`}>
              <div className="spread-visual__track"><span style={{ left: `${((selectedCommodity.average - selectedCommodity.min) / (selectedCommodity.max - selectedCommodity.min)) * 100}%` }} /></div>
              <div className="spread-visual__labels"><span>Min Rs {selectedCommodity.min}</span><span>Max Rs {selectedCommodity.max}</span></div>
            </div>
          </article>
          <article className="stat-card overview-kpi">
            <span className="stat-card__label">30-day average <span>· Rs/kg</span></span>
            <strong className="overview-kpi__value currency-value">Rs {selectedCommodity.monthAverage}</strong>
            <span className={`overview-kpi__detail ${monthDifference > 0 ? 'is-positive' : monthDifference < 0 ? 'is-negative' : ''}`}>{monthDifference === 0 ? 'Today matches the 30-day average' : `Today is Rs ${Math.abs(monthDifference)} ${monthDifference < 0 ? 'below' : 'above'} the 30-day average`}</span>
          </article>
          <article className="stat-card overview-kpi overview-kpi--change">
            <span className="stat-card__label">Change since yesterday</span>
            <strong className={`overview-kpi__value currency-value ${changeIsNegative ? 'is-negative' : 'is-positive'}`}>{selectedCommodity.change}</strong>
            <span className={`overview-kpi__detail ${changeIsNegative ? 'is-negative' : 'is-positive'}`}>{changeIsNegative ? '↓' : '↑'} {dailyPercent}% <span>· yesterday Rs {yesterdayAverage}</span></span>
          </article>
        </section>

        <form className="quote-check-bar" onSubmit={(event) => event.preventDefault()} aria-label="Check a vendor quote">
          <div className="quote-check-bar__intro"><span className="quote-check-bar__icon" aria-hidden="true">Rs</span><div><strong>Check a vendor&apos;s quote</strong><span>Compare {selectedCommodity.name} with today&apos;s Kalimati market range.</span></div></div>
          <label className="quote-check-bar__input"><span className="visually-hidden">Quoted price in rupees per kilogram</span><span>Rs</span><input type="number" min="0" step="0.01" inputMode="decimal" placeholder="Enter price" value={quotedPrice} onChange={(event) => setQuotedPrice(event.target.value)} /></label>
          {(() => {
            const diff = quotedValue - selectedCommodity.average
            const diffPercent = hasQuote ? Math.abs((diff / selectedCommodity.average) * 100).toFixed(1) : '0.0'
            const slightlyAbove = hasQuote && quotedValue > selectedCommodity.max && quotedValue <= selectedCommodity.max + selectedCommodity.average * .05
            const verdictClass = !hasQuote ? 'is-empty' : quoteWithinRange || quotedValue < selectedCommodity.min ? 'is-fair' : slightlyAbove ? 'is-caution' : 'is-high-risk'
            return <div className={`quote-feedback ${verdictClass}`} aria-live="polite">
              <span className="quote-verdict">{!hasQuote ? "Type a shopkeeper's rate to see if it's fair" : quoteWithinRange ? 'Fair rate · within today’s range' : quotedValue < selectedCommodity.min ? 'Below today’s range' : slightlyAbove ? 'A little above today’s range' : 'Well above today’s range'}</span>
              {hasQuote && <><span className="quote-feedback__difference">Rs {Math.abs(diff).toFixed(2).replace(/\.00$/, '')}/kg · {diff === 0 ? '0.0%' : `${diff > 0 ? '+' : '-'}${diffPercent}%`} vs today&apos;s avg</span><span className="quote-feedback__entered">Quote Rs {quotedValue}/kg</span>{user?.role === 'consumer' && <button className="quote-feedback__log" type="button" onClick={logQuoteAsClaim}>Log as Claim <span aria-hidden="true">→</span></button>}</>}
            </div>
          })()}
        </form>

        <div className="dashboard-content-grid">
          <section className="panel chart-panel" id="price-history">
            <div className="chart-panel__head">
              <h2>{selectedCommodity.name} price trend</h2>
              <span>{range}</span>
            </div>
            <PriceChart key={selectedCommodity.name} commodity={selectedCommodity} range={range} />
            <div className="chart-legend" aria-label="Chart legend">
              <span><i />Daily average</span>
              <span><i className="legend-band" />Min to max band</span>
              <span><i className="legend-average" />30-day average</span>
              <span><i className="legend-spike" />Flagged spike</span>
            </div>
          </section>

          <aside className="dashboard-side">
            <section className="panel alert-panel" id="price-alert">
              <h2>Price alert</h2>
              <p>Tell me when {selectedCommodity.name.toLowerCase()} drops to</p>
              <form className="alert-form" onSubmit={handleAlertSubmit}>
                <label className="alert-input-wrap"><span className="currency-value">Rs</span><input type="number" min="1" step="1" aria-label="Alert target price in rupees" value={targetPrice} onChange={(event) => setTargetPrice(event.target.value)} /></label>
                <span className="alert-unit">/ kg</span><button type="submit">Set alert</button>
              </form>
              <div className="alert-presets" aria-label="Quick alert targets">{[5, 10].map((percent) => { const preset = Math.round(selectedCommodity.average * (1 - percent / 100)); return <button key={percent} type="button" onClick={() => setTargetPrice(String(preset))}>-{percent}% · Rs {preset}</button> })}</div>
              {alertMessage && <p className="alert-confirmation currency-value" role="status">{alertMessage}</p>}
            </section>
            <section className="panel prices-panel" id="today-prices">
              <div className="prices-panel__heading">
                <h2>Today&apos;s prices</h2>
                <span>Rs per kg</span>
              </div>
              <label className="commodity-search"><span className="visually-hidden">Filter commodities</span><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" /><path d="m13 13 4 4" /></svg><input type="search" value={commoditySearch} onChange={(event) => setCommoditySearch(event.target.value)} placeholder="Search commodities" /></label>
              <div className="prices-table-scroll"><table className="prices-table">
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
                  {visibleCommodities.map((commodity) => (
                    <tr
                      key={commodity.name}
                      className={selectedName === commodity.name ? 'is-selected' : ''}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${commodity.name} price history`}
                      aria-pressed={selectedName === commodity.name}
                      onClick={() => selectCommodity(commodity.name)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault()
                          selectCommodity(commodity.name)
                        }
                      }}
                    >
                      <td>{commodity.name}</td>
                      <td className="currency-value">{commodity.min}</td>
                      <td className="currency-value">{commodity.max}</td>
                      <td className="currency-value">{commodity.average}</td>
                      <td><Sparkline values={commodity.values.slice(-7)} /></td>
                    </tr>
                  ))}
                  {visibleCommodities.length === 0 && <tr><td className="prices-empty" colSpan="5">No commodities match “{commoditySearch}”.</td></tr>}
                </tbody>
              </table></div>
            </section>
          </aside>
        </div>
      </main>
    </div>
  )
}
