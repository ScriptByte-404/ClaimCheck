import { useState } from 'react'

export default function PasswordField({ id, name, autoComplete, required, minLength, placeholder, value, onChange }) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="password-control">
      <input
        id={id}
        name={name}
        type={visible ? 'text' : 'password'}
        autoComplete={autoComplete}
        required={required}
        minLength={minLength}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      <button
        className="password-toggle"
        type="button"
        aria-label={visible ? 'Hide password' : 'Show password'}
        aria-pressed={visible}
        onClick={() => setVisible((current) => !current)}
      >
        {visible ? (
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
            <path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M9.9 5.2A10.8 10.8 0 0112 5c5.2 0 8.8 5.1 9.5 6.2a1.4 1.4 0 010 1.6 16 16 0 01-3.1 3.4M6.2 6.2a16.6 16.6 0 00-3.7 5 1.4 1.4 0 000 1.6C3.2 13.9 6.8 19 12 19c1 0 2-.2 2.9-.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
            <path d="M2.5 12s3.5-6.2 9.5-6.2 9.5 6.2 9.5 6.2-3.5 6.2-9.5 6.2S2.5 12 2.5 12Z" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        )}
      </button>
    </div>
  )
}
