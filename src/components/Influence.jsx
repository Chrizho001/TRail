import React, { useState, useMemo } from 'react';
import '../styles/Influence.css';

const ALL_PARTNERS = [
  {
    id: 'p-01',
    category: 'partners',
    name: 'Ma$$a',
    img: '/images/Frame 2106259192.png',
    desc: 'Leads "ALL_OR_NOTHING" in Trail Club Wars. Hosts special events for members.',
    meta: ['Club: ALL_OR_NOTHING', 'First Season: 2026'],
    cta: 'View club'
  },
  {
    id: 'p-02',
    category: 'partners',
    name: 'Hank',
    img: '/images/Frame 2106259219.png',
    desc: 'Strategic partner focusing on valuation models and auction mechanics.',
    meta: ['Partner: Hank Labs', 'Onboarded: 2025'],
    cta: 'Learn more'
  }
];

const CREATORS = [
  {
    id: 'c-01',
    category: 'creators',
    name: 'Melisa',
    img: '/images/Frame 2106259224.png',
    desc: 'Creator-run drops and curated puzzles — early access for members.',
    meta: ['Creator', 'Drops: Monthly'],
    cta: 'View creator'
  },
  {
    id: 'c-02',
    category: 'creators',
    name: 'Mercy',
    img: '/images/Frame 2106259225.png',
    desc: 'Community-first creative experiments and member playtests.',
    meta: ['Creator', 'Community Host'],
    cta: 'View creator'
  }
];

const CLUBS = [
  {
    id: 'cl-01',
    category: 'clubs',
    name: 'ALL_OR_NOTHING',
    img: '/images/Frame 2106259192.png',
    desc: 'Competitive club that organizes high-stakes auctions and events.',
    meta: ['Season: 1', 'Members: 1,200'],
    cta: 'View club'
  },
  {
    id: 'cl-02',
    category: 'clubs',
    name: 'Rally Riders',
    img: '/images/Frame 2106259219.png',
    desc: 'Event-driven club focused on collaborative bids and intel sharing.',
    meta: ['Season: 2', 'Members: 840'],
    cta: 'View club'
  },
  {
    id: 'cl-03',
    category: 'clubs',
    name: 'Founders',
    img: '/images/Frame 2106259223.png',
    desc: 'Founder-led initiatives and VIP signals for premium members.',
    meta: ['Season: 1', 'Invite-only'],
    cta: 'View club'
  }
];

const FILTERS = [
  { id: 'partners', label: 'Partners' },
  { id: 'creators', label: 'Creators' },
  { id: 'clubs', label: 'Club Wars' }
];

export default function Influence() {
  const [active, setActive] = useState('partners');

  const items = useMemo(() => {
    if (active === 'partners') return ALL_PARTNERS;
    if (active === 'creators') return CREATORS;
    return CLUBS;
  }, [active]);

  return (
    <section className="influence" aria-labelledby="influence-heading">
      <div className="container">
        <h2 id="influence-heading" className="influence-title">
          INFLUENCE OF <span>TRAIL</span>
        </h2>
        <p className="influence-sub">The creators, partners, and clubs shaping the simulation.</p>

        <div className="influence-filters" role="tablist" aria-label="Influence filters">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              className={`filter ${active === f.id ? 'active' : ''}`}
              onClick={() => setActive(f.id)}
              aria-pressed={active === f.id}
              role="tab"
              aria-selected={active === f.id}
            >
              {f.label}
              <span className="filter-underline" aria-hidden />
            </button>
          ))}
        </div>

        <div className="partners-grid" role="list" aria-live="polite">
          { }
          {active === 'partners' && items[0] && (
            <div
              className="partner large card-appear"
              role="article"
              aria-labelledby={`partner-${items[0].id}-name`}
              style={{ animationDelay: '80ms' }}
            >
              <img src={items[0].img} alt={`${items[0].name} image`} />
              <div className="partner-bio">
                <div id={`partner-${items[0].id}-name`} className="partner-name">{items[0].name}</div>
                <div className="partner-desc">{items[0].desc}</div>
                <div className="partner-meta">
                  {items[0].meta.map((m, i) => <span key={i}>{m}</span>)}
                </div>
                <button className="view-club" onClick={() => console.log('Viewing', items[0].id)}>{items[0].cta}</button>
              </div>
            </div>
          )}

          { }
          <div className="partner-grid-small">
            {items.slice(active === 'partners' ? 1 : 0).map((p, idx) => (
              <div
                className="small-card card-appear"
                key={p.id}
                role="article"
                aria-labelledby={`pname-${p.id}`}
                style={{ animationDelay: `${120 + idx * 80}ms` }}
                tabIndex={0}
              >
                <img src={p.img} alt={`${p.name} portrait`} />
                <div className="pname" id={`pname-${p.id}`}>{p.name}</div>

                <div className="small-overlay">
                  <div className="small-desc">{p.desc}</div>
                  <div className="small-meta">
                    {p.meta.map((m, i) => <span key={i} className="meta-pill">{m}</span>)}
                  </div>
                  <button
                    className="small-cta"
                    onClick={() => console.log('CTA', p.id)}
                    aria-label={`${p.cta} ${p.name}`}
                  >
                    {p.cta}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}