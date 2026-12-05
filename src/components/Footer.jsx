import React from "react";
import { SITE_NAME, SITE_DOMAIN } from "../constants";

export default function Footer({ onNavigate }) {
  const handleNav = (e, page) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page);
    }
  };

  return (
    <footer className="footer-mumbai">
      <nav className="footer-nav-links" aria-label="Footer Navigation">
        <a href="/" onClick={(e) => handleNav(e, "home")} className="footer-legal-link">
          Home
        </a>
        <span className="footer-sep">•</span>
        <a href="/about" onClick={(e) => handleNav(e, "about")} className="footer-legal-link">
          About Us
        </a>
        <span className="footer-sep">•</span>
        <a href="/blog" onClick={(e) => handleNav(e, "blog")} className="footer-legal-link">
          Editorial / Blog
        </a>
        <span className="footer-sep">•</span>
        <a href="/privacy" onClick={(e) => handleNav(e, "privacy")} className="footer-legal-link">
          Privacy Policy
        </a>
        <span className="footer-sep">•</span>
        <a href="/terms" onClick={(e) => handleNav(e, "terms")} className="footer-legal-link">
          Terms &amp; Conditions
        </a>
        <span className="footer-sep">•</span>
        <a href="/disclaimer" onClick={(e) => handleNav(e, "disclaimer")} className="footer-legal-link">
          Disclaimer
        </a>
        <span className="footer-sep">•</span>
        <a href="/sitemap.xml" className="footer-legal-link">
          Sitemap
        </a>
      </nav>

      <p className="footer-copyright">
        {SITE_NAME} &bull; {SITE_DOMAIN} &bull; ALL RIGHTS RESERVED 2026
      </p>

      <div className="footer-disclaimer-box">
        <p>
          <strong>DISCLAIMER:</strong> {SITE_NAME} is an informational website that provides
          daily schedules, historical charts, educational terminology guides, and awareness updates
          for reference purposes only. We do not promote, organize, or facilitate gambling or
          wagering activities. Please follow applicable laws in your jurisdiction.
        </p>
      </div>
    </footer>
  );
}
