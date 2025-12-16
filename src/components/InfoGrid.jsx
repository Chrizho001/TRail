import React from 'react';
import '../styles/InfoGrid.css';

const items = [
  { id:'01', title:'AUCTION PREVIEW', body:'Know what’s coming before the crowd. Get early alerts on auctions so you can position and compete first.', badge:'Live Auction', time:'17 : 17 GST', small:'Reward · Burj Khalifa Unit #115', button: 'Bid' },
  { id:'02', title:'PUZZLE FRAGMENTS', body:'Puzzle fragments reveal the map. Get notified when they drop and solve them before others find them.', badge:'New Fragment', small:'Paris #21/30' },
  { id:'03', title:'FOUNDER SIGNALS', body:'Direct access to founder announcements. No middlemen. Get notified the second new drops go live.', small:'Verified', note:'New collectible drops in 48 hours' },
  { id:'04', title:'WIN TRACKING', body:'Monitor your success rate and optimize your strategy', small:'Total Stats', note:'Auctions • 1,289 • Success Rate • 87%' }
];

export default function InfoGrid(){
  return (
    <section className="info container" aria-label="Highlights">
      <div className="info-grid">
        {items.map((it, idx) => (
          <article
            className={`info-card ${idx % 2 === 0 ? 'bright' : 'dark'} animate`}
            key={it.id}
            style={{ animationDelay: `${idx * 80}ms` }}
            tabIndex={0}
            aria-labelledby={`info-title-${it.id}`}
            role="group"
          >
            <div className="card-head">
              <div className="card-num" aria-hidden>{it.id}</div>
              <h3 id={`info-title-${it.id}`} className="card-title">{it.title}</h3>
            </div>

            <p className="card-body">{it.body}</p>

            {it.badge && <div className="badge" aria-hidden>{it.badge}</div>}

            <div className="card-footer">
              <div className="small">{it.small}</div>
              {it.button && (
                <button
                  className="mini"
                  onClick={() => console.log(`${it.button} clicked: ${it.title}`)}
                  aria-label={`${it.button} for ${it.title}`}
                >
                  {it.button}
                </button>
              )}
            </div>

            {it.note && <div className="card-note" aria-live="polite">{it.note}</div>}
          </article>
        ))}
      </div>
    </section>
  );
}