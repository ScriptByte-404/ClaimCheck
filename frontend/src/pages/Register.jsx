import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'consumer',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [acceptedPolicies, setAcceptedPolicies] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)
    try {
      await register(formData.name, formData.email, formData.password, formData.role)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout mode="register">
      <h2 className="auth-heading">Sign up</h2>
      <p className="auth-subheading">Choose how you will use ClaimCheck.</p>

      <div className="auth-role-list" role="group" aria-label="Account type">
        <button
          className={`auth-role-option${formData.role === 'consumer' ? ' auth-role-option--active' : ''}`}
          type="button"
          aria-pressed={formData.role === 'consumer'}
          onClick={() => setFormData((previous) => ({ ...previous, role: 'consumer' }))}
        >
          Consumer
        </button>
        <button
          className={`auth-role-option${formData.role === 'farmer' ? ' auth-role-option--active' : ''}`}
          type="button"
          aria-pressed={formData.role === 'farmer'}
          onClick={() => setFormData((previous) => ({ ...previous, role: 'farmer' }))}
        >
          Farmer
        </button>
      </div>

      {error && <div className="auth-error" role="alert">{error}</div>}

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-field">
          <label htmlFor="register-name">Username</label>
          <input
            id="register-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            placeholder="Choose a username"
            value={formData.name}
            onChange={handleChange}
          />
        </div>
        <div className="auth-field">
          <label htmlFor="register-email">Email address</label>
          <input
            id="register-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div className="auth-field">
          <label htmlFor="register-password">Password</label>
          <input
            id="register-password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            placeholder="At least 8 characters"
            value={formData.password}
            onChange={handleChange}
          />
        </div>
        <div className="auth-field">
          <label htmlFor="register-confirm-password">Confirm password</label>
          <input
            id="register-confirm-password"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            placeholder="Repeat your password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
        </div>
        <div className="auth-consent">
          <input
            id="accept-policies"
            name="acceptPolicies"
            type="checkbox"
            required
            checked={acceptedPolicies}
            onChange={(event) => setAcceptedPolicies(event.target.checked)}
          />
          <label htmlFor="accept-policies">
            I agree to the <Link to="/terms">Terms of Service</Link> and <Link to="/privacy">Privacy Policy</Link>.
          </label>
        </div>
        <button className="auth-submit" type="submit" disabled={loading}>
          {loading ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="auth-switch">
        Already registered? <Link to="/login">Log in</Link>
      </p>
    </AuthLayout>
  )
}
