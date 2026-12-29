import { Link } from "react-router-dom";
import { navLinks } from "../data";
import { analyticsConfigured } from "../lib/analytics";
export const socialLinks = [
  { name: "Instagram", href: "https://www.instagram.com/esggei/" },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/earthsprings-global-grace-empowerment-initiative-esggei-aa132537b/",
  },
  { name: "X (Twitter)", href: "https://x.com/esggei" },
];
export function SocialIcon({ name }: {name: string}) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
    {name === "Instagram" ? <>
      <rect x="2" y="2" width="20" height="20" rx="6" stroke="currentColor" strokeWidth="2" fill="none" />
      <circle cx="12" cy="12" r="4.6" stroke="currentColor" strokeWidth="2" fill="none" />
      <circle cx="18" cy="6" r="1.25" />
    </> : name === "LinkedIn" ? <>
      <circle cx="4" cy="4" r="2.25" />
      <path d="M2 8h4v14H2zm7 0h4v2c1-1.6 2.5-2.4 4.4-2.4 4 0 5 2.7 5 6V22h-4.2v-7.4c0-2.1-.5-3.3-2.4-3.3S13 13 13 15v7H9z"/>
    </> : <path d="M18.9 2H22l-7.6 8.7L23 22h-6.8l-5.3-7-6.1 7H1.6l7.8-8.9L1 2h7l4.9 6.5zM17 20h2L7 4H5z"/>}
  </svg>;
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-layout">
          <div className="footer-brand">
            <Link to="/" className="brand" aria-label="ESGGEI home">
              <img
                src="/images/logo-mark-light.webp"
                alt="ESGGEI logo"
                width="44"
                height="44"
                loading="lazy"
              />
              <span>ESGGEI</span>
            </Link>
            <p>Empowering lives. Restoring hope.</p>
            <div className="social-links" aria-label="Social profiles">
              {socialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <SocialIcon name={link.name} />
                  <span className="sr-only">{link.name} (opens in a new tab)</span>
                </a>
              ))}
            </div>
          </div>
          <div>
            <h2>Explore</h2>
            <nav aria-label="Footer navigation" className="footer-navigation">
              {[...navLinks, { name: "Contact Us", href: "/partner" }].map(
                (link) => (
                  <Link key={link.href} to={link.href}>
                    {link.name}
                  </Link>
                ),
              )}
            </nav>
          </div>
          <div>
            <h2>Get in touch</h2>
            <address>
              <a href="mailto:esggei@gmail.com">esggei@gmail.com</a>
              <a href="tel:+2348064676210">0806 467 6210</a>
              <p>
                No 16 MD Umar Close,
                <br />
                NAF Valley Estate,
                <br />
                Asokoro, Abuja
              </p>
            </address>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} EarthSprings Global Grace Empowerment
            Initiative.
          </p>
          <div>
            <Link to="/privacy">Privacy notice</Link>
            {analyticsConfigured && (
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(
                    new Event("esggei:analytics-preferences"),
                  )
                }
              >
                Analytics preferences
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
