import Brand from './Brand'

export default function AuthLayout({ mode, children, storyFooter }) {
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
              {storyFooter}
            </>
          ) : (
            <>
              <h1 className="auth-story__title">Know if the price is fair before you agree to it.</h1>
              <p className="auth-story__copy">
                Compare any quoted price with Kalimati wholesale data, for shoppers and for farmers.
              </p>
              <div className="price-comparison" aria-label="Illustrative tomato price comparison">
                <div className="price-comparison__heading">
                  <div>
                    <h2>Live Price Comparison</h2>
                    <p>Illustrative tomato prices · Rs per kg</p>
                  </div>
                  <span className="price-comparison__commodity">Tomato</span>
                </div>
                <div className="price-comparison__rows">
                  <div className="price-comparison__row">
                    <span className="price-comparison__mark price-comparison__mark--shopper" aria-hidden="true">S</span>
                    <span className="price-comparison__label">Shopper check</span>
                    <strong className="currency-value">Rs 120/kg</strong>
                    <span className="price-card__tag">High</span>
                    <span className="price-comparison__meter"><i style={{ width: '84%' }} /></span>
                  </div>
                  <div className="price-comparison__row">
                    <span className="price-comparison__mark price-comparison__mark--farmer" aria-hidden="true">F</span>
                    <span className="price-comparison__label">Farmer check</span>
                    <strong className="currency-value">Rs 25/kg</strong>
                    <span className="price-card__tag price-card__tag--low">Below fair</span>
                    <span className="price-comparison__meter"><i style={{ width: '18%' }} /></span>
                  </div>
                  <div className="price-comparison__row price-comparison__row--market">
                    <span className="price-comparison__mark price-comparison__mark--market" aria-hidden="true">K</span>
                    <span className="price-comparison__label">Kalimati wholesale</span>
                    <strong className="currency-value">Rs 58/kg</strong>
                    <span className="price-comparison__source">Market reference</span>
                    <span className="price-comparison__meter"><i style={{ width: '48%' }} /></span>
                  </div>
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
