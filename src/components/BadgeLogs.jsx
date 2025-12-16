import React from 'react';
import '../styles/BadgeLogs.css';

export default function BadgeLogs() {
  return (
    <section className="badge-logs">
      <div className="container">
        <div className="badge-panel">
          <div className="badge-left">
            <img src="/images/Frame 2106259185.png" alt="badge icon" />
          </div>
          <div className="badge-right">
            <h3>BADGE CLAIM TRANSMISSION</h3>
            <p>Genesis pathway unlocked — visual proof shareable across all platforms. Status you can flex.</p>
            <div className="duration">DURATION: <span>0:30</span></div>
            <div className="want">WANT YOUR CLIP SPOTLIGHTED?</div>
          </div>
        </div>

        <div className="logs-panel">
          <h3>Auction Win Logs</h3>
          <div className="log">
            <div className="log-row"><strong>User:</strong> <span>@RASHED_AE</span></div>
            <div className="log-row"><strong>Action:</strong> <span>Dutch Auction #7 — Asset Gamma</span></div>
            <div className="log-row"><strong>Result:</strong> <span>Winning Bid 38,500,000 PBT</span></div>
            <div className="log-row"><strong>Time to win:</strong> <span>14:03:47 GST</span></div>
            <div className="log-row"><strong>Advantage:</strong> <span>Channel alert received 06:00 UTC (8h early)</span></div>
            <div className="log-row"><strong>Badge Earned:</strong> <span>Auction Dominator (Platinum)</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}