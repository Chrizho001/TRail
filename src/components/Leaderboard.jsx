import React, { useRef, useState, useEffect } from 'react';
import '../styles/Leaderboard.css';

const rows = [
  { rank: '01', user: '@TECHFLEXSG', xp: '200,000', pbt: '10M', badges: 7 },
  { rank: '02', user: '@DESIGNHAUEN', xp: '150,000', pbt: '15M', badges: 5 },
  { rank: '03', user: '@CREATIVENEST', xp: '300,000', pbt: '20M', badges: 12 },
  { rank: '04', user: '@INNOVATEHUB', xp: '250,000', pbt: '8M', badges: 8 },
  { rank: '05', user: '@FUTURETECH', xp: '180,000', pbt: '5M', badges: 6 },
  { rank: '06', user: '@NEXTGENDESIGN', xp: '320,000', pbt: '12M', badges: 10 },
  { rank: '07', user: '@SMARTSOLUTIONS', xp: '290,000', pbt: '18M', badges: 15 },
];

const WAITLIST_URL =
  'https://bumtjzlazjhyriaqjqlx.supabase.co/functions/v1/join-waitlist';

export default function Leaderboard() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalState, setModalState] = useState({ ok: false, message: '' });
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (modalOpen) {
      closeBtnRef.current?.focus();
      if (modalState.ok) {
        const t = setTimeout(() => setModalOpen(false), 3500);
        return () => clearTimeout(t);
      }
    }
  }, [modalOpen, modalState]);

  function validateEmail(addr) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !validateEmail(email)) {
      setModalState({
        ok: false,
        message: 'Please enter a valid name and email address.',
      });
      setModalOpen(true);
      return;
    }

    setLoading(true);

    try {
      const payload = {
        email,
        name,
        referrer: window.location.href,
        user_agent: navigator.userAgent,
      };

      const res = await fetch(WAITLIST_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'Request failed');
      }

      setModalState({
        ok: true,
        message: 'Successfully joined the waitlist.',
      });

      setName('');
      setEmail('');
    } catch (err) {
      setModalState({
        ok: false,
        message: err.message || 'Network error',
      });
    } finally {
      setLoading(false);
      setModalOpen(true);
    }
  }

  return (
    <section className="leaderboard-section">
      <div className="leaderboard-frame">
        <div className="leaderboard-inner">
          <table className="leaderboard-table">
            <thead>
              <tr>
                <th />
                <th>RANK</th>
                <th>USER</th>
                <th>XP</th>
                <th>PBT</th>
                <th>BADGES</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, idx) => (
                <tr
                  key={idx}
                  tabIndex={0}
                  className="leaderboard-row"
                  aria-label={`${r.rank} ${r.user}, XP ${r.xp}, PBT ${r.pbt}, badges ${r.badges}`}
                >
                  <td className="col-icon">
                    <svg className="arrow-icon" viewBox="0 0 24 24">
                      <path
                        d="M4 20 L20 4 M9 4 L20 4 L20 15"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </td>
                  <td>{r.rank}</td>
                  <td>{r.user}</td>
                  <td>{r.xp}</td>
                  <td>{r.pbt}</td>
                  <td>{r.badges}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CTA */}
      <div className="run-cta-section">
        <div className="run-cta container">
          <h2 className="run-cta-title">Begin Your Run</h2>
          <p className="run-cta-sub">
            Join the waitlist. Get early puzzle access, first founder drop, and
            priority invite.
          </p>

          <form className="run-form" onSubmit={handleSubmit}>
            <input
              className="run-input"
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={loading}
              required
            />

            <input
              className="run-input"
              type="email"
              placeholder="your.email@domain.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
            />

            <button className="run-btn" type="submit" disabled={loading}>
              {loading ? 'Sending…' : 'Join Waitlist →'}
            </button>
          </form>
            <div className="run-features" role="list" aria-hidden="false">
            <div className="run-feature" role="listitem">
              <i className="fas fa-bolt run-feature-icon" aria-hidden="true" />
              <div className="run-feature-text">
                <div className="run-feature-title">Early Puzzle</div>
                <div className="run-feature-sub">First fragment access</div>
              </div>
            </div>

            <div className="run-feature" role="listitem">
              <i className="fas fa-lock run-feature-icon" aria-hidden="true" />
              <div className="run-feature-text">
                <div className="run-feature-title">Founder Drop</div>
                <div className="run-feature-sub">Exclusive transmission</div>
              </div>
            </div>

            <div className="run-feature" role="listitem">
              <i className="fas fa-clock run-feature-icon" aria-hidden="true" />
              <div className="run-feature-text">
                <div className="run-feature-title">Priority Invite</div>
                <div className="run-feature-sub">First-mover status</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {modalOpen && (
        <div
          className="waitlist-modal-backdrop"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="waitlist-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`modal-icon-wrap ${
                modalState.ok ? 'ok' : 'err'
              }`}
            >
              {modalState.ok ? '✓' : '✕'}
            </div>

            <h3>{modalState.ok ? 'Sent' : 'Oops'}</h3>
            <p>{modalState.message}</p>

            <button
              ref={closeBtnRef}
              className="modal-close"
              onClick={() => setModalOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}