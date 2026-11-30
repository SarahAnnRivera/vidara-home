import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="vidara-footer">

      <div className="footer-identity">
        <Link to="/">
          <h2>VIDARA</h2>
        </Link>
        <p>The Art of Living</p>
        <span>◇</span>
      </div>

      <div className="footer-columns">

        <div className="footer-column">
          <h3>Explore</h3>

          <Link to="/#collections">
            Our Collections
          </Link>

          <Link to="/#about">
            Our Philosophy
          </Link>

          <a
            href="https://formaprivatewellness.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Discover FORMA ↗
          </a>
        </div>

        <div className="footer-column">
          <h3>Information</h3>

          <Link to="/policy/privacy">
            Privacy Policy
          </Link>

          <Link to="/policy/terms">
            Terms of Use
          </Link>

          <Link to="/policy/affiliate">
            Affiliate Disclosure
          </Link>
        </div>

        <div className="footer-column">
          <h3>Partnerships</h3>

          <Link to="/policy/partnerships">
            Become a VIDARA Partner
          </Link>

          <Link to="/policy/contact">
            Contact Us
          </Link>
        </div>

      </div>

      <div className="footer-copyright">
        © {new Date().getFullYear()} VIDARA — The Art of Living
      </div>

    </footer>
  );
}