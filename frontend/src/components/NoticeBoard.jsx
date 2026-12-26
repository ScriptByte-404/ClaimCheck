import { useEffect, useState } from 'react'
import { noticesApi } from '../api/noticesApi'

export default function NoticeBoard() {
  const [notices, setNotices] = useState([])
  useEffect(() => { noticesApi.list().then((data) => setNotices(data.notices || [])).catch(() => {}) }, [])
  if (!notices.length) return null
  return <section className="user-notices" aria-label="Notices">{notices.map((notice) => <article key={notice.id} className={'user-notice is-' + notice.kind}><strong>{notice.title}</strong><p>{notice.message}</p></article>)}</section>
}
