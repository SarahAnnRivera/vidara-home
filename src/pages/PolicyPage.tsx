
import { Link, useParams } from 'react-router-dom';
import {
  getPolicyById,
  contactEmail,
  partnershipEmail
} from '../data/Policies';
import Footer from '../components/Footer';
import './PolicyPage.css';

export default function PolicyPage() {
  const { policyId } = useParams();
  const policy = getPolicyById(policyId || '');

  if (!policy) {
    return (
      <main className="showroom-not-found">
        <h1>Page Not Found</h1>
        <Link to="/">Return to VIDARA</Link>
      </main>
    );
  }

  const isPartnership = policy.id === 'partnerships';

  return (
    <main className="policy-page">

      <nav className="detail-nav">
        <Link to="/">← Return Home</Link>
        <Link to="/" className="detail-brand">
          VIDARA
        </Link>
        <span>The Art of Living</span>
      </nav>

      <header className="policy-header">
        <span className="policy-eyebrow">
          The House of VIDARA
        </span>

        <h1>{policy.title}</h1>
        <p>{policy.subtitle}</p>

        <div className="policy-ornament">
          <span />
          ◇
          <span />
        </div>
      </header>

      <article className="policy-content">
        {policy.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
          </section>
        ))}

        <div className="policy-contact">
          <a
            className="policy-contact-button"
            href={`mailto:${isPartnership ? partnershipEmail : contactEmail}?subject=${
              encodeURIComponent(
                isPartnership
                  ? 'VIDARA Partnership Inquiry'
                  : 'VIDARA Inquiry'
              )
            }`}
          >
            {isPartnership
              ? 'Introduce Your Brand'
              : 'Contact VIDARA'}
            {' ↗'}
          </a>
        </div>

      </article>

      <Footer />

    </main>
  );
}
