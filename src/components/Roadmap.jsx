import React from 'react';
import '../styles/Roadmap.css';

const timelineData = [
  {
    phase: 'PHASE 1 - IGNITION (NOW → Q1 2026)',
    title: 'THE HYPE ENGINE',
    bullets: [
      '5,000+ daily participants in the trail airdrop',
      '90,000+ community members',
      '400,000+ total impressions',
      'Growing creator involvement',
      'XP_DROP ecosystem (tasks, shares, referrals)',
      'Waitlist heat-building cycle',
    ],
    goal: 'Heat. Velocity. Cultural Mass.'
  },
  {
    phase: 'PHASE 2 - BETA LAUNCH (Q1 2026)',
    title: 'TRAIL COMES ALIVE',
    bullets: [
      'Release of Trail on Telegram mini app',
      'Auctions v1',
      'Clubs v1',
      'Creator tools v1',
      'Enhanced XP engine',
      'Full waitlist migration',
    ],
    goal: 'Stability, Retention, And Culture Testing.'
  },
  {
    phase: 'PHASE 3 - FULL LAUNCH (Q1 → Q2 2026)',
    title: 'THE WORLD OPENS',
    bullets: [
      'Global release',
      'Trail HQ official openings',
      'Trail VR dome launch',
      'Season 1 auctions',
      'Club wars (public & celebrity)',
      'Creator spotlight season 2',
      'Store launch (cosmetics, badges, frames)',
    ],
    goal: '500K–1M Users, 1.5M+ Bids, 200K+ Puzzle Clears.'
  },
  {
    phase: 'PHASE 4 - ARC ONE (2026 → 2027)',
    title: 'THE EXPANSION ERA',
    bullets: [
      '1M → 5M total users',
      '100B → 1000B data points collected',
      'Creator seasons & auction championships',
      'Daily auctions + competitive events',
      'Puzzle city expansions',
      'Tribe formation patterns',
      'Emotional and competitive signatures',
    ],
    goal: 'Full Density For The Intelligence Engine.'
  },
  {
    phase: 'PHASE 5 - ARC TWO (2027 → 2028)',
    title: 'THE INTELLIGENCE LAYER',
    bullets: [
      'Influence graphs',
      'Tribe prediction models',
      'Cultural clustering',
      'Creator impact weighting',
      'Emotional volatility mapping',
      'Behavioral correlation engines',
    ],
    goal: 'Turn TRAIL Into A Cultural Engine.'
  },
  {
    phase: 'PHASE 6 - ARC 3-5 (2028 → 2030)',
    title: 'THE BEHAVIOURAL FUTURE',
    bullets: [
      'Arc 3 — Infrastructure layer: simulation-as-a-service, creator + brand modeling tools',
      'Arc 4 — Cultural OS: reputation graph, influence scoring, user behavioural credentials',
      'Arc 5 — Predictive engine: cultural forecasting, attention trends, volatility prediction',
    ],
    goal: 'TRAIL Becomes A Predictive Cultural Infrastructure.'
  },
];

export default function Roadmap() {
  return (
    <section className="roadmap-section" aria-labelledby="roadmap-heading">
      <div className="roadmap-container">
        <h2 id="roadmap-heading" className="roadmap-title">
          The <span className="highlight">Roadmap</span>
        </h2>

        <div className="timeline" role="list" aria-label="Roadmap timeline">
          <svg
            className="timeline-svg"
            viewBox="0 0 1000 1400"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="8" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <path
              d="
                M500 40
                L500 120
                L500 300
                L500 540
                L500 780
                L500 1020
                L500 1260
                C540 1320, 660 1320, 700 1280
                C760 1220, 820 1140, 880 1120
              "
              fill="none"
              stroke="#9ae34a"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.95"
              style={{ filter: 'url(#glow)' }}
              className="timeline-path"
            />

            <path className="connector" d="M500 120 H760" stroke="#9ae34a" strokeWidth="3" strokeLinecap="round" opacity="0.88" />
            <path className="connector" d="M500 300 H240" stroke="#9ae34a" strokeWidth="3" strokeLinecap="round" opacity="0.88" />
            <path className="connector" d="M500 540 H760" stroke="#9ae34a" strokeWidth="3" strokeLinecap="round" opacity="0.88" />
            <path className="connector" d="M500 780 H240" stroke="#9ae34a" strokeWidth="3" strokeLinecap="round" opacity="0.88" />
            <path className="connector" d="M500 1020 H760" stroke="#9ae34a" strokeWidth="3" strokeLinecap="round" opacity="0.88" />
            <path className="connector" d="M500 1260 H240" stroke="#9ae34a" strokeWidth="3" strokeLinecap="round" opacity="0.88" />

            <circle cx="500" cy="120" r="14" className="timeline-node" />
            <circle cx="500" cy="300" r="14" className="timeline-node" />
            <circle cx="500" cy="540" r="14" className="timeline-node" />
            <circle cx="500" cy="780" r="14" className="timeline-node" />
            <circle cx="500" cy="1020" r="14" className="timeline-node" />
            <circle cx="500" cy="1260" r="14" className="timeline-node" />

            <circle cx="880" cy="1120" r="8" fill="#bff15e" opacity="0.95" />
          </svg>

          <div className="timeline-items">
            {timelineData.map((item, idx) => (
              <article
                className={`timeline-item ${idx % 2 === 0 ? 'right' : 'left'}`}
                key={idx}
                role="listitem"
                tabIndex={0}
                style={{ animationDelay: `${idx * 120}ms` }}
                aria-labelledby={`phase-${idx}`}
              >
                <div className="phase-label" id={`phase-${idx}`}>{item.phase}</div>

                <div className="timeline-card">
                  <h3 className="card-title"><span className="icon" aria-hidden>⟲</span> {item.title}</h3>

                  <ul className="card-list">
                    {item.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>

                  <div className="card-goal">Goal → <strong>{item.goal}</strong></div>
                </div>
              </article>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
