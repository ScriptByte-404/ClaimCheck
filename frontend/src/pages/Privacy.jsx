import { Link } from 'react-router-dom'

const sections = [
  { id: 'collected', title: '1. Information used by the app', body: 'When you register, the app receives your name, email address, and password. The server hashes the password before saving it. If you submit a claim, the crop, description, amount, status, and date are associated with your account.' },
  { id: 'use', title: '2. How information is used', body: 'Account information is used to create your account, sign you in, and connect your claims to you. The app uses account roles to control which claim actions are available.' },
  { id: 'storage', title: '3. Storage and cookies', body: 'Account and claim records are stored in the configured PostgreSQL database. An HTTP-only cookie is used for sign-in and is configured to expire after 24 hours. The project operator is responsible for the database and its backups.' },
  { id: 'market', title: '4. Market data and alerts', body: 'The dashboard currently uses sample price values in the frontend; it does not fetch live market prices. The price-alert control displays a confirmation in the page but does not save an alert or send a notification.' },
  { id: 'services', title: '5. Third-party services', body: 'The interface requests font files from Google Fonts. A browser may share basic connection information with Google when loading those files.' },
  { id: 'choices', title: '6. Your choices', body: 'You can log out to clear your sign-in cookie. For requests about account information or claims, contact the ClaimCheck project operator.' },
  { id: 'updates', title: '7. Policy updates', body: 'This policy describes the current student-project implementation and may need to change as the application changes. Review this page for updates.' },
]

export default function Privacy() {
  return <main className="legal-page">
    <header className="legal-header"><Link className="legal-brand" to="/">Claim<span>Check</span></Link><nav aria-label="Legal navigation"><Link to="/terms">Terms of use</Link><Link to="/login">Log in</Link></nav></header>
    <section className="legal-intro"><p className="legal-label">PROJECT INFORMATION</p><h1>Privacy policy</h1><p>A plain-language summary of information used by this project.</p><span>Updated December 2026</span></section>
    <div className="legal-layout"><nav className="legal-toc" aria-label="On this page"><strong>On this page</strong>{sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.title.replace(/^\d+\. /, '')}</a>)}</nav>
      <article className="legal-content"><p className="legal-notice">This is a project policy draft describing the current app. It should be reviewed by the service operator before production use.</p>
        {sections.map(section => <section id={section.id} key={section.id}><h2>{section.title}</h2><p>{section.body}</p></section>)}
        <div className="legal-bottom"><span>Related reading</span><Link to="/terms">Read the Terms of Use →</Link></div>
      </article></div>
    <footer className="legal-footer"><Link to="/">ClaimCheck</Link><span>Crop-market context for Nepal</span><Link to="/terms">Terms</Link></footer>
  </main>
}
