import Brand from './Brand'

export default function AuthLayout({ mode, children }) {
  const isRegister = mode === 'register'

  return (
    <div className="auth-shell">
      <aside className={`auth-story${isRegister ? ' auth-story--register' : ''}`}>
        <Brand />
        <div className="auth-story__content">
          {isRegister ? (
            <>
              <h1 className="auth-story__title">Create your account in under a minute.</h1>
              <div className="auth-benefits">
                <div className="auth-benefit">
                  <strong>Shoppers</strong>
                  <span>Check a retail quote against today&apos;s wholesale price.</span>
                </div>
                <div className="auth-benefit">
                  <strong>Farmers</strong>
                  <span>See whether a trader&apos;s offer sits in a fair range.</span>
                </div>
                <div className="auth-benefit">
                  <strong>Everyone</strong>
                  <span>Follow commodities and get an alert at your target price.</span>
                </div>
              </div>
            </>
          ) : (
            <>
              <h1 className="auth-story__title">Know if the price is fair before you agree to it.</h1>
              <p className="auth-story__copy">
                Compare any quoted price with Kalimati wholesale data, for shoppers and for farmers.
              </p>
              <div className="price-illustration" aria-label="Example tomato price checks">
                <div className="price-card price-card--shopper">
                  <div className="price-card__label">Shopper check · Tomato</div>
                  <div className="price-card__amount">Rs 120/kg <span className="price-card__tag">High</span></div>
                  <div className="price-card__bar"><span /><span /><span /></div>
                </div>
                <div className="price-card price-card--farmer">
                  <div className="price-card__label">Farmer check · Tomato</div>
                  <div className="price-card__amount">Rs 25/kg <span className="price-card__tag price-card__tag--low">Below fair</span></div>
                  <div className="price-card__bar"><span /><span /><span /></div>
                </div>
                <div className="price-card price-card--wholesale">
                  <svg className="mini-chart" viewBox="0 0 100 35" aria-hidden="true">
                    <path d="m2 29 18-11 13 4 15-13 18 8 15-6 13 10" fill="none" stroke="#dc2a19" strokeWidth="1.5" />
                    <circle cx="94" cy="21" r="2" fill="#dc2a19" />
                  </svg>
                  <div className="price-card__label">Wholesale · Tomato</div>
                  <div className="price-card__amount">Rs 58</div>
                </div>
              </div>
            </>
          )}
        </div>
      </aside>
      <main className="auth-main">
        <section className="auth-form-wrap">{children}</section>
      </main>
    </div>
  )
}
