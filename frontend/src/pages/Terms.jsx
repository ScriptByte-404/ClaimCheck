import { Link } from 'react-router-dom'

const sections = [
  { id: 'service', title: '1. About the service', body: 'ClaimCheck is a student project for exploring produce-market context and managing crop-related claims. Market prices shown in the dashboard are illustrative sample data and should not be treated as a live quote, guarantee, or professional advice.' },
  { id: 'accounts', title: '2. Your account', body: 'Keep your registration information accurate and protect your sign-in credentials. You are responsible for activity carried out through your account. Contact the project operator if you believe your account has been used without permission.' },
  { id: 'roles', title: '3. Account roles', body: 'Consumers can submit and manage their own claims. Farmers can view submitted claims and update their review status. Administrator accounts are provisioned by a trusted operator and are not available through public registration.' },
  { id: 'claims', title: '4. Claim information', body: 'Only submit information you are permitted to share. ClaimCheck associates the crop, description, requested amount, status, and submission date with the account that created the claim.' },
  { id: 'availability', title: '5. Availability and changes', body: 'This project is provided for demonstration and may change as it is developed. Features may be unavailable or revised. These project terms should be reviewed by the service operator before any production use.' },
  { id: 'contact', title: '6. Questions', body: 'For questions about these project terms, contact the ClaimCheck project operator.' },
]

export default function Terms() {
  return <main className="legal-page">
    <header className="legal-header"><Link className="legal-brand" to="/">Claim<span>Check</span></Link><nav aria-label="Legal navigation"><Link to="/privacy">Privacy policy</Link><Link to="/login">Log in</Link></nav></header>
    <section className="legal-intro"><p className="legal-label">PROJECT INFORMATION</p><h1>Terms of use</h1><p>What to know when using the ClaimCheck demonstration.</p><span>Updated December 2026</span></section>
    <div className="legal-layout"><nav className="legal-toc" aria-label="On this page"><strong>On this page</strong>{sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.title.replace(/^\d+\. /, '')}</a>)}</nav>
      <article className="legal-content"><p className="legal-notice">ClaimCheck is a student project. These terms are informational and are not a substitute for a production service’s reviewed legal terms.</p>
        {sections.map(section => <section id={section.id} key={section.id}><h2>{section.title}</h2><p>{section.body}</p></section>)}
        <div className="legal-bottom"><span>Related reading</span><Link to="/privacy">Read the Privacy Policy →</Link></div>
      </article></div>
    <footer className="legal-footer"><Link to="/">ClaimCheck</Link><span>Crop-market context for Nepal</span><Link to="/privacy">Privacy</Link></footer>
  </main>
}
