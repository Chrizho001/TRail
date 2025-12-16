import React from 'react';
import '../styles/ClaimSection.css';

export default function ClaimSection() {
  return (
    <section className="claim-section">
      <div className="claim-inner container">
        <h2 className="claim-title">72 hours to first claim</h2>

        <div className="claim-stage">
          <div className="big-arrow" aria-hidden />
        
          <img className="card-overlay" src="/images/envato-labs-image-edit - 2025-12-02T005055.390 1.png" alt="" aria-hidden />

          <div className="steps">
            <div className="step step-1">
              <div className="num">01</div>
              <div className="step-content">
                <h3>Subscribe & Authenticate</h3>
                <p>Initiate: Join the broadcast (no chat noise). One-way transmission layer. Timestamp-verified signals only.</p>
              </div>
            </div>

            <div className="step step-2">
              <div className="num">02</div>
              <div className="step-content">
                <h3>Receive & Recon</h3>
                <p>Preview auction → Set bid timer → Prepare positioning. All alerts GST-timestamped. Calendar export included.</p>
              </div>
            </div>

            <div className="step step-3">
              <div className="num">03</div>
              <div className="step-content">
                <h3>Execute & Share</h3>
                <p>Claim status, post proof, climb leaderboard. Badge unlocked → Profile display → Exclusive access.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}