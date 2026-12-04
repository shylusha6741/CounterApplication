import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h3 className="footer-logo">
            Shylusha's <span>FoodieHub.</span>
          </h3>
          <p className="footer-tagline">
            Bringing happiness to your table, one meal at a time.
          </p>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>
          <ul className="footer-inline-links">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>·</li>
            <li>
              <a href="#menu">Menu</a>
            </li>
            <li>·</li>
            <li>
              <a href="#offers">Offers</a>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Contact</h4>
          <p>hello@foodiehub.com</p>
          <p>+91 98765 43210</p>
          <div className="footer-socials">
            <a href="#instagram" aria-label="Instagram">
              Instagram
            </a>
            <span>·</span>
            <a href="#twitter" aria-label="Twitter">
              Twitter
            </a>
            <span>·</span>
            <a href="#facebook" aria-label="Facebook">
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;