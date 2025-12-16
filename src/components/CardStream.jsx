import React from 'react';
import '../styles/CardStream.css';

const posts = [
  {
    id: 1,
    tags: ['#auction', '#beta'],
    time: '17 : 17 GST',
    authorName: 'TRAIL by PartBuy',
    authorHandle: '@trailbypartbuy',
    text: 'AUCTION PREVIEW: Asset Alpha opens 02:14 UTC (Mar. 2026) Dutch Auction Starting price: 50,000 PBT',
    img: '/images/Vector 1.png',
    stats: '999 · 1,581 · 9,867',
    tactical: 'Act fast – Dutch auctions start high and drop. Recommended move: recon asset value, set bid timer for 02:14 UTC.'
  },
  {
    id: 2,
    tags: ['#drop', '#fragment'],
    time: '12 : 02 GST',
    authorName: 'TRAIL by PartBuy',
    authorHandle: '@trailbypartbuy',
    text: 'PUZZLE FRAGMENTS: New fragment drops tonight — be ready to decode the map and claim priority access.',
    img: '/images/Vector 1 (1).png',
    stats: '421 · 842 · 1,210',
    tactical: 'Monitor the fragment feed and join the fastest solvers — early solves often lead to alpha signals.'
  },
  {
    id: 3,
    tags: ['#founder', '#signal'],
    time: '09 : 44 GST',
    authorName: 'TRAIL by PartBuy',
    authorHandle: '@trailbypartbuy',
    text: 'FOUNDER SIGNALS: Founders will drop DAO update and rumored mint announcement — premium members get the ping first.',
    img: '/images/Vector 1 (2).png',
    stats: '1,122 · 2,004 · 3,190',
    tactical: 'Set alerts for founder posts — these are high-conviction signals that often move markets.'
  }
];

export default function CardStream() {
  return (
    <section className="stream container" aria-label="Member Stream">
      <h2 className="stream-title">
        THIS IS WHAT <span className="ital">MEMBERS SEE</span><br />
        BEFORE PUBLIC CHATTER
      </h2>

      <div className="stream-grid" role="list">
        {posts.map((p, idx) => (
          <article
            className="stream-item card-animate"
            key={p.id}
            style={{ animationDelay: `${idx * 90}ms` }}
            role="listitem"
            tabIndex={0}
            aria-labelledby={`stream-head-${p.id}`}
          >
            <div className="meta">
              <div className="meta-left" aria-hidden>
                <span className="hash">{p.tags.join(' ')}</span>
              </div>
              <div className="meta-right">
                <span className="time">{p.time}</span>
              </div>
            </div>

            <div className="tweet-frame">
              <div className="tweet-top">
                <div className="avatar" aria-hidden />
                <div className="tweet-head">
                  <div id={`stream-head-${p.id}`} className="t-name">{p.authorName}</div>
                  <div className="t-handle">{p.authorHandle}</div>
                </div>
                <button
                  className="follow"
                  aria-pressed="false"
                  aria-label={`Follow ${p.authorName}`}
                  onClick={() => console.log('Follow clicked', p.id)}
                >
                  Follow
                </button>
              </div>

              <p className="tweet-text">{p.text}</p>

              {p.img && (
                <div className="tweet-media" aria-hidden>
                  <img src={p.img} alt="" loading="lazy" />
                </div>
              )}

              <div className="tweet-stats" aria-hidden>{p.stats}</div>
            </div>

            <div className="tactical" aria-live="polite">
              <div className="tact-title">TACTICAL_INTERPRETATION:</div>
              <div className="tact-body">{p.tactical}</div>
            </div>

            <button
              className="calendar"
              onClick={() => console.log('Add to Calendar', p.id)}
              aria-label={`Add event for post ${p.id} to calendar`}
            >
              Add to Calendar
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}