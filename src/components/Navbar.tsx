import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import MotionSwitch from "./MotionSwitch";
import { Menu, X } from "lucide-react";
import { navLinks } from "../data";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);
  useEffect(() => {
    if (!isOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [isOpen]);
  const active = (href: string) =>
    href === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(href);
  return (
    <header className="site-header">
      <div className="site-container header-layout">
        <Link to="/" className="brand" aria-label="ESGGEI home">
          <img src="/images/logo-small.webp" alt="ESGGEI logo" width="70" height="43" />
          <span>ESGGEI</span>
        </Link>
        <nav className="desktop-navigation" aria-label="Main navigation">
          {navLinks.filter(link => ["/about","/projects","/blog"].includes(link.href)).map(link => {
            const child = link.href === "/about" ? navLinks.find(item => item.href === "/team") :
              link.href === "/projects" ? navLinks.find(item => item.href === "/gallery") : null;
            return <div className="nav-cluster" key={link.href}
              onKeyDown={event => {
                if (event.key === "Escape") {
                  event.currentTarget.querySelector("a")?.focus();
                  event.currentTarget.dataset.dismissed = "true";
                }
              }}
              onPointerEnter={event => delete event.currentTarget.dataset.dismissed}
              onFocus={event => delete event.currentTarget.dataset.dismissed}>
              <Link to={link.href} aria-current={active(link.href) ? "page" : undefined}>{link.name}</Link>
              {child && <div className="nav-sub"><Link to={child.href} aria-current={active(child.href) ? "page" : undefined}>{child.name}</Link></div>}
            </div>;
          })}
          <Link
            className="button button-light"
            to="/partner"
            aria-current={active("/partner") ? "page" : undefined}
          >
            Contact
          </Link>
        </nav>
        <MotionSwitch />
        <button
          ref={button}
          type="button"
          className="mobile-menu-button"
          aria-label="Toggle menu"
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? (
            <X aria-hidden="true" size={24} />
          ) : (
            <Menu aria-hidden="true" size={24} />
          )}
        </button>
      </div>
      {isOpen && (
        <nav
          id="mobile-navigation"
          className="mobile-navigation"
          aria-label="Mobile navigation"
        >
          {[...navLinks, { name: "Contact Us", href: "/partner" }].map(
            (link) => (
              <Link
                key={link.href}
                to={link.href}
                aria-current={active(link.href) ? "page" : undefined}
              >
                {link.name}
              </Link>
            ),
          )}
        </nav>
      )}
    </header>
  );
}
