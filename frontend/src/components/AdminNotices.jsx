import { useEffect, useState } from 'react'
import { noticesApi } from '../api/noticesApi'

export default function AdminNotices() {
  const [notices, setNotices] = useState([])
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')
  const [kind, setKind] = useState('info')
  const [editing, setEditing] = useState(null)
  const [error, setError] = useState('')

  async function refresh() {
    try { setNotices((await noticesApi.list()).notices || []) }
    catch { setError('Could not load notices right now.') }
  }

  useEffect(() => { refresh() }, [])

  async function submit(event) {
    event.preventDefault()
    setError('')
    try {
      const values = { title: title.trim(), message: message.trim(), kind }
      if (editing) await noticesApi.update(editing, values)
      else await noticesApi.create(values)
      setTitle('')
      setMessage('')
      setKind('info')
      setEditing(null)
      await refresh()
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save this notice.')
    }
  }

  async function remove(id) {
    try {
      await noticesApi.remove(id)
      setNotices((current) => current.filter((notice) => notice.id !== id))
    } catch (err) {
      setError(err.response?.data?.message || 'Could not remove this notice.')
    }
  }

  return <section className="panel admin-notices" aria-labelledby="admin-notices-title">
    <div className="admin-notices__heading"><div><h2 id="admin-notices-title">Admin notices</h2><p>Share a service update or market announcement with signed-in users.</p></div><span className="watchlist-count">Admin tools</span></div>
    <form onSubmit={submit}>
      <label htmlFor="notice-title">Notice title</label><input id="notice-title" maxLength="140" minLength="3" required value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Market update" />
      <label htmlFor="notice-message">Message</label><textarea id="notice-message" maxLength="2000" minLength="3" required rows="3" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Write a short update for ClaimCheck users" />
      <label htmlFor="notice-kind">Notice type</label><select id="notice-kind" value={kind} onChange={(event) => setKind(event.target.value)}><option value="info">Information</option><option value="warning">Warning</option><option value="urgent">Urgent</option></select>
      <div className="admin-notices__actions"><button className="alert-create-submit" type="submit">{editing ? 'Save notice' : 'Publish notice'}</button>{editing && <button type="button" className="admin-notices__cancel" onClick={() => { setEditing(null); setTitle(''); setMessage(''); setKind('info') }}>Cancel edit</button>}</div>
    </form>
    {error && <p className="profile-feedback is-error" role="alert">{error}</p>}
    <div className="admin-notices__published"><h3>Published notices</h3>{notices.length ? notices.map((notice) => <article key={notice.id} className={'admin-notice is-' + notice.kind}><div><strong>{notice.title}</strong><p>{notice.message}</p></div><button type="button" onClick={() => { setEditing(notice.id); setTitle(notice.title); setMessage(notice.message); setKind(notice.kind) }}>Edit</button><button className="watchlist-remove" type="button" onClick={() => remove(notice.id)} aria-label={'Delete notice: ' + notice.title}>×</button></article>) : <p className="admin-notices__empty">No notices published.</p>}</div>
  </section>
}
