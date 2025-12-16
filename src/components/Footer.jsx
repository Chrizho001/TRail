import React, { useState } from 'react';
import '../styles/Footer.css'; 

export default function Footer() {
  const [newsletterStatus, setNewsletterStatus] = useState('idle');
  

  async function handleNewsletterSubmit(e) {
    e.preventDefault();

    setNewsletterStatus('submitting');

    const form = e.target;
    const data = new FormData(form);

    try {
      const res = await fetch('https://formspree.io/f/mzznqzdb', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        setNewsletterStatus('done');
        form.reset();

        
        setTimeout(() => setNewsletterStatus('idle'), 3000);
      } else {
        setNewsletterStatus('error');
      }
    } catch {
      setNewsletterStatus('error');
    }
  }

  return (



    
    <footer className="site-footer" aria-labelledby="footer-heading">

            { }
      <div className="footer-disclaimers container">
        <div className="disclaimer-box legal-box" role="region" aria-labelledby="legal-title">
          <h5 id="legal-title" className="disclaimer-title">LEGAL &amp; LICENSING</h5>
          <p className="disclaimer-text">
            TRAIL is a licensed gaming content production platform operated by <strong>PARTBUY GAMING CONTENT PRODUCTION L.L.C.</strong> (Dubai). All platform activities are simulation-based for education and entertainment purposes. No financial instruments required. No real-world asset trading. Pure competitive gaming.
          </p>
        </div>

        <div className="disclaimer-box sim-box" role="region" aria-labelledby="sim-title">
          <h5 id="sim-title" className="disclaimer-title">SIMULATION DISCLAIMER</h5>
          <p className="disclaimer-text">
            Platform uses economic concepts (tokenization, auctions, governance) as game mechanics for skill-building. All in-platform currencies (XP, PBT) are strictly in-platform tools and hold no monetary value outside the TRAIL ecosystem.
          </p>
        </div>
      </div>
      <div className="footer-top">
        <div className="container footer-grid">
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About TRAIL</a></li>
              <li><a href="#license">Dubai Gaming License</a></li>
              <li><a href="#press">Press Kit</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>PLATFORM</h4>
            <ul>
              <li><a href="#how">How it works</a></li>
              <li><a href="#auctions">6 Auction Types</a></li>
              <li><a href="#clubs">Club System</a></li>
              <li><a href="#puzzle">Puzzle Progression</a></li>
              <li><a href="#xp">XP & PBT Economy</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>RESOURCES</h4>
            <ul>
              <li><a href="#amin">Amin.chat (AI Guide)</a></li>
              <li><a href="#faq">FAQs</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>COMMUNITY</h4>
            <ul>
              <li><a href="https://t.me/OfficialTrail_By_Partbuy" target="_blank" rel="noreferrer">Telegram</a></li>
              <li><a href="https://x.com/trailbypartbuy?s=21" target="_blank" rel="noreferrer">X / Twitter</a></li>
              <li><a href="https://youtube.com/@trailbypartbuy" target="_blank" rel="noreferrer">YouTube</a></li>
              <li><a href="https://www.instagram.com/trailbypartbuy" target="_blank" rel="noreferrer">Instagram</a></li>
              <li><a href="https://www.tiktok.com/@trailbypartbuy" target="_blank" rel="noreferrer">TikTok</a></li>
            </ul>
          </div>

          { }
          <div className="footer-col newsletter">
            <h4>NEWSLETTER</h4>
            <p className="newsletter-note">Get weekly tactical updates</p>

            <form
              className="newsletter-form"
              onSubmit={handleNewsletterSubmit}
            >
              <input
                type="email"
                name="email"
                placeholder="Enter email"
                required
                disabled={
                  newsletterStatus === 'submitting' ||
                  newsletterStatus === 'done'
                }
              />

              <button
                type="submit"
                className="subscribe-btn"
                disabled={
                  newsletterStatus === 'submitting' ||
                  newsletterStatus === 'done'
                }
              >
                {newsletterStatus === 'idle' && 'Subscribe'}
                {newsletterStatus === 'submitting' && 'Submitting…'}
                {newsletterStatus === 'done' && 'Done ✓'}
                {newsletterStatus === 'error' && 'Try Again'}
              </button>
            </form>
          </div>
        </div>
      </div>



      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <div className="brand">
            <div className="nav-left">
              <div className="logo">
                <img src="/images/trail-logo.png" alt="TRAIL Logo" className="logo-image" />
              </div>
            </div>

            <div className="copy">Copyright © 2025 PartBuy. All rights reserved.</div>
          </div>

          <div className="center-links" aria-hidden="false">
            <span className="join-label">Join Community</span>
            <nav className="social-icons" aria-label="Community links">
              <a href="https://t.me/OfficialTrail_By_Partbuy" className="social" aria-label="Telegram" title="Telegram" target="_blank" rel="noreferrer">
                <i className="fab fa-telegram-plane" aria-hidden="true" />
              </a>
              <a href="https://x.com/trailbypartbuy?s=21"  className="social" aria-label="X/Twitter" title="X / Twitter" target="_blank" rel="noreferrer">
                <i className="fab fa-twitter" aria-hidden="true" />
              </a>
              <a href="https://www.instagram.com/trailbypartbuy?igsh=dTlkNG5uajJqMjg2&utm_source=qr" className="social" aria-label="Instagram" title="Instagram" target="_blank" rel="noreferrer">
                <i className="fab fa-instagram" aria-hidden="true" />
              </a>
              <a href="https://www.tiktok.com/@trailbypartbuy?_t=ZN-90tjIEpRbew&_r=1" className="social" aria-label="TikTok" title="TikTok" target="_blank" rel="noreferrer">
                <i className="fab fa-tiktok" aria-hidden="true" />
              </a>
              <a href="https://youtube.com/@trailbypartbuy?si=LCVGBGnzM4EiS73u" className="social" aria-label="YouTube" title="YouTube" target="_blank" rel="noreferrer">
                <i className="fab fa-youtube" aria-hidden="true" />
              </a>
            </nav>
          </div>

          <div className="legal-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}