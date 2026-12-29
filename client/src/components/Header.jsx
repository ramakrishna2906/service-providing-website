import React, { useEffect, useState } from "react";

export default function Header({ ticketCount, user, onOpenIntake, onOpenPortal, onOpenAdmin }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`} id="siteHeader">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Arohaforever Services Home">
          <span className="brand-mark" aria-hidden="true">
            <span className="bm-sq bm-lime" />
            <span className="bm-sq bm-white" />
          </span>
          <span className="brand-wordmark">
            <strong>arohaforever</strong>
            <small>services</small>
          </span>
        </a>

        <nav className="primary-nav" aria-label="Primary navigation">
          <a href="#vision" className="nav-pill nav-pill-white">
            Vision &amp; Mission
          </a>
          <a href="#services" className="nav-pill nav-pill-white">
            Services
          </a>
          <a href="#contact" className="nav-pill nav-pill-white">
            Contact Us
          </a>
          <button type="button" className="nav-pill nav-pill-outline" onClick={onOpenPortal}>
            {user ? "Admin Queue" : "My Tickets"}
            <span className="ticket-badge" aria-label="active tickets">
              {ticketCount}
            </span>
          </button>
          <button type="button" className="nav-pill nav-pill-lime" onClick={onOpenIntake}>
            Get Started
          </button>
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-expanded={menuOpen}
          aria-controls="mobileDrawer"
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      {menuOpen && (
        <nav className="mobile-drawer" id="mobileDrawer" aria-label="Mobile navigation">
          <div className="mobile-drawer-inner">
            <a href="#vision" className="mobile-link" onClick={closeMenu}>
              Vision &amp; Mission
            </a>
            <a href="#services" className="mobile-link" onClick={closeMenu}>
              Services
            </a>
            <a href="#triage" className="mobile-link" onClick={closeMenu}>
              Live Diagnostic
            </a>
            <a href="#cases" className="mobile-link" onClick={closeMenu}>
              Case Studies
            </a>
            <a href="#pricing" className="mobile-link" onClick={closeMenu}>
              Pricing
            </a>
            <a href="#faq" className="mobile-link" onClick={closeMenu}>
              FAQ
            </a>
            <a href="#contact" className="mobile-link" onClick={closeMenu}>
              Contact Us
            </a>
            <div className="mobile-drawer-actions">
              <button
                type="button"
                className="nav-pill nav-pill-white"
                onClick={() => {
                  closeMenu();
                  onOpenPortal();
                }}
              >
                {user ? "Admin Queue" : "My Tickets"} ({ticketCount})
              </button>
              <button
                type="button"
                className="nav-pill nav-pill-outline"
                onClick={() => {
                  closeMenu();
                  onOpenAdmin();
                }}
              >
                {user ? `Hi, ${user.name.split(" ")[0]}` : "Engineer Login"}
              </button>
              <button
                type="button"
                className="nav-pill nav-pill-lime"
                onClick={() => {
                  closeMenu();
                  onOpenIntake();
                }}
              >
                Get Started
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
