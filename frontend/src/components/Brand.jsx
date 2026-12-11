import { Link } from 'react-router-dom'

export default function Brand() {
  return (
    <Link className="brand" to="/" aria-label="ClaimCheck home">
      <span className="brand__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none">
          <path d="M5 18.5c2.8-6.1 6.8-9.5 13.5-11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M7.5 17.5c-.5-4.1 1.4-7.3 5.2-8.5 1.2 4.3-.5 7.3-5.2 8.5Z" fill="currentColor" />
          <circle cx="18" cy="5.5" r="2.5" fill="#f3c94c" />
        </svg>
      </span>
      <span>ClaimCheck</span>
    </Link>
  )
}
