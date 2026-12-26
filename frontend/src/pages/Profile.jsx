import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Brand from '../components/Brand'
import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { user, updateProfile, logout } = useAuth()
  const navigate = useNavigate()
  const [selected, setSelected] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const displayName = user?.name || user?.email?.split('@')[0] || 'Account'
  const isAdmin = user?.role === 'admin'
  const image = selected || user?.profile_picture || ''

  async function chooseImage(event) {
    const file = event.target.files?.[0]
    if (!file) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 2 * 1024 * 1024) {
      setError('Choose a PNG, JPG, or WebP image under 2 MB.')
      event.target.value = ''
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setSelected(String(reader.result))
      setError('')
      setMessage('')
    }
    reader.readAsDataURL(file)
  }

  async function save(event) {
    event.preventDefault()
    if (!selected) return
    setSaving(true)
    setError('')
    setMessage('')
    try {
      await updateProfile(selected)
      setSelected('')
      setMessage('Your profile picture has been updated.')
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save your profile picture.')
    } finally {
      setSaving(false)
    }
  }

  async function removePicture() {
    setSaving(true)
    setError('')
    try {
      await updateProfile(null)
      setSelected('')
      setMessage('Profile picture removed.')
    } catch (err) {
      setError(err.response?.data?.message || 'Could not remove your profile picture.')
    } finally {
      setSaving(false)
    }
  }

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  return (
    <div className="dashboard profile-page">
      <header className="dashboard-header">
        <div className="dashboard-brand-nav"><Brand /><nav className="dashboard-nav" aria-label="Main navigation">
          <Link to="/dashboard">Dashboard</Link><Link to="/verify-deal">Verify deal</Link><Link to="/watchlist">Watchlist</Link><Link to="/alerts">Alerts</Link>
        </nav></div>
        <div className="dashboard-user"><Link className="dashboard-avatar-link" to="/profile" aria-label="Open profile">{user?.profile_picture ? <img className="dashboard-avatar" src={user.profile_picture} alt="" /> : <span className="dashboard-avatar" aria-hidden="true">{displayName.slice(0, 2).toUpperCase()}</span>}</Link><span>{displayName}</span><span className="dashboard-role">{user?.role || 'consumer'}</span><button className="dashboard-logout" type="button" onClick={handleLogout}>Log out</button></div>
      </header>
      <main className="dashboard-main profile-main">
        <div className="dashboard-title-row"><div><h1>Your profile</h1><p>Manage the picture shown with your ClaimCheck account.</p></div></div>
        <section className="panel profile-card">
          <div className="profile-card__identity">
            {image ? <img className="profile-picture-preview" src={image} alt={displayName + ' profile'} /> : <span className="profile-picture-empty" aria-hidden="true">{displayName.slice(0, 1).toUpperCase()}</span>}
            <div><h2>{displayName}</h2><p>{user?.email}</p><span className="profile-role">{user?.role}</span></div>
          </div>
          <form className="profile-picture-form" onSubmit={save}>
            <label htmlFor="profile-picture-file">Profile picture <span>{isAdmin ? '(optional for administrators)' : '(required for your account)'}</span></label>
            <input id="profile-picture-file" type="file" accept="image/png,image/jpeg,image/webp" onChange={chooseImage} />
            <small>Use a PNG, JPG, or WebP image up to 2 MB.</small>
            {error && <p className="profile-feedback is-error" role="alert">{error}</p>}
            {message && <p className="profile-feedback" role="status">{message}</p>}
            <div className="profile-actions"><button type="submit" disabled={!selected || saving}>{saving ? 'Saving…' : 'Save profile picture'}</button>{isAdmin && user?.profile_picture && <button className="profile-remove" type="button" disabled={saving} onClick={removePicture}>Remove picture</button>}</div>
          </form>
        </section>
      </main>
    </div>
  )
}
