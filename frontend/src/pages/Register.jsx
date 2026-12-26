import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import PasswordField from '../components/PasswordField'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'consumer',
    profilePicture: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [acceptedPolicies, setAcceptedPolicies] = useState(false)
  const [picturePreview, setPicturePreview] = useState('')
  const { register } = useAuth()
  const navigate = useNavigate()
  const passwordStrength = [
    formData.password.length >= 8,
    /[a-z]/.test(formData.password) && /[A-Z]/.test(formData.password),
    /\d/.test(formData.password),
    /[^A-Za-z0-9]/.test(formData.password),
  ].filter(Boolean).length

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  const handlePicture = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 2 * 1024 * 1024) {
      setError('Choose a PNG, JPG, or WebP image under 2 MB.')
      event.target.value = ''
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setFormData((previous) => ({ ...previous, profilePicture: String(reader.result) }))
      setPicturePreview(String(reader.result))
      setError('')
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }
    if (formData.role !== 'admin' && !formData.profilePicture) {
      setError('Add a profile picture to create your account.')
      return
    }

    setLoading(true)
    try {
      await register(formData.name, formData.email, formData.password, formData.role, formData.profilePicture)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const registerStoryFooter = (
    <div className="price-alert-preview price-comparison" role="group" aria-label="Example active price alert">
      <div className="price-alert-preview__heading">
        <div className="price-alert-preview__title">
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none">
            <path d="M18 9a6 6 0 00-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h2>Price Alert Preview</h2>
        </div>
        <span className="price-alert-preview__status"><i aria-hidden="true" />Watching</span>
      </div>
      <div className="price-alert-preview__details">
        <strong>Tomato (Big)</strong>
        <span className="currency-value">Target: Rs 50/kg</span>
      </div>
    </div>
  )

  return (
    <AuthLayout mode="register" storyFooter={registerStoryFooter}>
      <h2 className="auth-heading">Sign up</h2>
      <p className="auth-subheading">Choose how you will use ClaimCheck.</p>

      <div className="auth-role-list" role="group" aria-label="Account type">
        <button
          className={`auth-role-option${formData.role === 'consumer' ? ' auth-role-option--active' : ''}`}
          type="button"
          aria-pressed={formData.role === 'consumer'}
          onClick={() => setFormData((previous) => ({ ...previous, role: 'consumer' }))}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none"><circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.7" /><path d="M5.5 19c.7-3.1 3-4.8 6.5-4.8s5.8 1.7 6.5 4.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
          <span className="auth-role-option__copy"><strong>Consumer</strong><small>Compare retail quotes</small></span>
        </button>
        <button
          className={`auth-role-option${formData.role === 'farmer' ? ' auth-role-option--active' : ''}`}
          type="button"
          aria-pressed={formData.role === 'farmer'}
          onClick={() => setFormData((previous) => ({ ...previous, role: 'farmer' }))}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none"><path d="M4 19.5c1-5.7 4.5-9.6 11.8-11.2-.6 7.2-4.4 10.8-11.8 11.2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><path d="M4.5 20c2.2-3.1 5-5.6 8.7-7.9M14 5.2c1.8-1.5 3.7-1.8 5.8-1.2.6 2.2.2 4.1-1.3 5.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
          <span className="auth-role-option__copy"><strong>Farmer</strong><small>Check trader offers</small></span>
        </button>
      </div>

      {error && <div className="auth-error" role="alert">{error}</div>}

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-field profile-upload-field">
          <label htmlFor="register-profile-picture">Profile picture <span>(required)</span></label>
          <div className="profile-upload-control">
            {picturePreview ? <img src={picturePreview} alt="Profile preview" /> : <span className="profile-upload-placeholder" aria-hidden="true">{formData.name ? formData.name.slice(0, 1).toUpperCase() : '+'}</span>}
            <label className="profile-upload-button" htmlFor="register-profile-picture">{picturePreview ? 'Choose a different image' : 'Choose profile image'}</label>
            <input id="register-profile-picture" type="file" accept="image/png,image/jpeg,image/webp" required onChange={handlePicture} />
            <small>PNG, JPG or WebP · up to 2 MB</small>
          </div>
        </div>
        <div className="auth-field">
          <label htmlFor="register-name">Username</label>
          <div className="auth-input-wrap">
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none"><circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.7" /><path d="M5.5 19c.7-3.1 3-4.8 6.5-4.8s5.8 1.7 6.5 4.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
            <input id="register-name" name="name" type="text" autoComplete="name" required minLength={2} placeholder="Choose a username" value={formData.name} onChange={handleChange} />
          </div>
        </div>
        <div className="auth-field">
          <label htmlFor="register-email">Email address</label>
          <div className="auth-input-wrap">
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" /><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
            <input id="register-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" value={formData.email} onChange={handleChange} />
          </div>
        </div>
        <div className="auth-field">
          <label htmlFor="register-password">Password</label>
          <PasswordField
            id="register-password"
            name="password"
            autoComplete="new-password"
            required
            minLength={8}
            placeholder="At least 8 characters"
            value={formData.password}
            onChange={handleChange}
          />
          <div className="password-strength" aria-label={`Password strength: ${passwordStrength} of 4`}>
            <div className="password-strength__segments" aria-hidden="true">
              {[0, 1, 2, 3].map((segment) => <span key={segment} className={segment < passwordStrength ? `is-active strength-${passwordStrength}` : ''} />)}
            </div>
            <span>{formData.password ? ['Add variety', 'Weak', 'Fair', 'Good', 'Strong'][passwordStrength] : 'Use 8+ characters'}</span>
          </div>
        </div>
        <div className="auth-field">
          <label htmlFor="register-confirm-password">Confirm password</label>
          <PasswordField
            id="register-confirm-password"
            name="confirmPassword"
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
