import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { claimsApi } from '../api/claimsApi'
import { useAuth } from '../context/AuthContext'

const emptyForm = { crop: '', description: '', amount: '' }

export default function Claims() {
  const { user } = useAuth()
  const location = useLocation()
  const [claims, setClaims] = useState([])
  const [form, setForm] = useState(() => ({ ...emptyForm, ...location.state?.claimDraft }))
  const [editing, setEditing] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const canReview = ['farmer', 'admin'].includes(user?.role)

  const refresh = useCallback(async () => {
    try { setClaims((await claimsApi.getClaims()).claims) }
    catch (err) { setError(err.response?.data?.message || 'Could not load claims.') }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { refresh() }, [refresh])

  async function submit(event) {
    event.preventDefault(); setError('')
    try {
      const data = { ...form, amount: Number(form.amount) }
      if (editing) await claimsApi.updateClaim(editing.id, data)
      else await claimsApi.createClaim(data)
      setEditing(null); setForm(emptyForm); await refresh()
    } catch (err) { setError(err.response?.data?.message || 'Could not save claim.') }
  }

  async function remove(id) {
    if (!window.confirm('Delete this claim?')) return
    try { await claimsApi.deleteClaim(id); await refresh() }
    catch (err) { setError(err.response?.data?.message || 'Could not delete claim.') }
  }

  async function changeStatus(claim, status) {
    try { await claimsApi.updateClaim(claim.id, { status }); await refresh() }
    catch (err) { setError(err.response?.data?.message || 'Could not update claim status.') }
  }

  function startEdit(claim) {
    setEditing(claim); setForm({ crop: claim.crop, description: claim.description, amount: claim.amount })
  }

  return <main className="claims-page">
    <header className="claims-header"><div><Link to="/dashboard">← Dashboard</Link><p className="claims-eyebrow">CLAIMCHECK · CLAIMS</p><h1>Crop claims</h1><p>Submit and manage crop-related claims.</p></div><span className="claims-role">{user?.role}</span></header>
    {error && <p className="claims-error" role="alert">{error}</p>}
    {!canReview && <form className="claims-form" onSubmit={submit}>
      <h2>{editing ? 'Edit claim' : 'New claim'}</h2>
      <label>Crop<input required minLength={2} value={form.crop} onChange={e => setForm({ ...form, crop: e.target.value })} placeholder="e.g. Tomato" /></label>
      <label>Description<textarea required value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Describe the issue or claim" /></label>
      <label>Amount (Rs)<input required type="number" min="0.01" step="0.01" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} /></label>
      <div className="claims-actions"><button type="submit">{editing ? 'Save changes' : 'Submit claim'}</button>{editing && <button type="button" className="claims-secondary" onClick={() => { setEditing(null); setForm(emptyForm) }}>Cancel</button>}</div>
    </form>}
    <section className="claims-list"><h2>{canReview ? 'Claims to review' : 'Your claims'}</h2>{loading ? <p>Loading claims…</p> : claims.length === 0 ? <p>No claims yet.</p> : claims.map(claim => <article className="claim-card" key={claim.id}>
      <div className="claim-card__top"><div><h3>{claim.crop}</h3>{claim.owner_name && <span>Submitted by {claim.owner_name}</span>}</div><span className={`claim-status claim-status--${claim.status.toLowerCase()}`}>{claim.status}</span></div>
      <p>{claim.description}</p><div className="claim-card__bottom"><strong>Rs {Number(claim.amount).toLocaleString()}</strong><time>{new Date(claim.created_at).toLocaleDateString()}</time><div className="claims-actions">
        {!canReview && <><button className="claims-secondary" onClick={() => startEdit(claim)}>Edit</button><button className="claims-danger" onClick={() => remove(claim.id)}>Delete</button></>}
        {canReview && <><button className="claims-secondary" onClick={() => changeStatus(claim, 'Approved')}>Approve</button><button className="claims-danger" onClick={() => changeStatus(claim, 'Rejected')}>Reject</button></>}
      </div></div>
    </article>)}</section>
  </main>
}
