import React, { useState } from "react";
import "../styles/Waitlist.css";



const WAITLIST_URL =
  "https://bumtjzlazjhyriaqjqlx.supabase.co/functions/v1/join-waitlist";

const PRICING = [
  {
    title: "Free Tier",
    price: "$0",
    subtitle: "CORE ACCESS",
    perks: [
      "6 auction types",
      "Primary & Secondary marketplace",
      "Tutorials Levels 1-5",
      "Club membership (Silver tier min)",
      "Puzzle progression (all 10 landmarks)",
      "Basic Amin guidance",
    ],
  },
  {
    title: "XP Booster",
    price: "$4.99",
    subtitle: "/month",
    perks: [
      "2x XP multiplier on all activities",
      "Faster tier progression",
      "Enhanced streak bonuses",
    ],
  },
  {
    title: "Premium",
    price: "$19.99",
    subtitle: "/month",
    popular: true,
    perks: [
      "Everything in Free + XP Booster",
      "Advanced tutorials (Levels 6-10)",
      "Exclusive Amin reactions & animations",
      "Priority auction access",
      "Club creation rights (Gold tier)",
      "Premium badge display",
    ],
  },
  {
    title: "Founders Edition",
    price: "$499.99",
    subtitle: "one-time payment",
    perks: [
      "Permanent Premium access",
      "VIP status across all features",
      "Genesis Club qualification pathway",
      "Founder-exclusive transmissions",
      'Profile badge: "OG Founder"',
      "No recurring fees, ever",
    ],
  },
];

const FAQ_ITEMS = [
  {
    q: "Is this a chat?",
    a: "No. TRAIL Official Channel is a one-way broadcast layer — no noise, only timestamped signals. Think mission control transmissions, not group debates.",
  },
  {
    q: "Do I need a wallet to join?",
    a: "Not for waitlist or channel access. Wallet required only when you're ready to participate in auctions and claim on-platform rewards (beta launch+).",
  },
  {
    q: "Will my identity be public on leaderboards?",
    a: "You control visibility. Leaderboard display is optional — use your real handle, pseudonym, or stay anonymous. Your choice.",
  },
  {
    q: "How soon will drops start?",
    a: "Waitlist phase (now): XP stacking and referral rewards active today. Beta launch (November 2025): Full auction signals, puzzle drops, and founder transmissions begin.",
  },
  {
    q: "How do I verify founder drops?",
    a: "Every founder transmission is timestamp-verified and archived in channel history for complete transparency. No claims without proof.",
  },
  {
    q: "What if I'm in a different timezone?",
    a: "All alerts are UTC-timestamped with local calendar export links. Set your timezone once; all future alerts auto-convert.",
  },
  {
    q: "Can I join clubs during waitlist?",
    a: "Clubs launch with beta (November 2025). During waitlist, focus on XP accumulation and tier positioning — club entry requires Silver tier minimum (25,000 XP).",
  },
  {
    q: "What's the difference between TRAIL platform and this channel?",
    a: "Platform = full simulation (auctions, marketplace, clubs, puzzles). Channel = tactical intel layer (alerts, previews, founder drops). Channel subscribers execute faster because they see signals first.",
  },
];

function validateEmail(addr) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr);
}

export default function Waitlist() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  // statusType: null | "ok" | "error"
  const [statusType, setStatusType] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");

  const [openFAQ, setOpenFAQ] = useState(null);

  async function submit(e) {
    e.preventDefault();

    // Basic validation
    if (!name.trim()) {
      setStatusType("error");
      setStatusMessage("Please enter your name.");
      clearStatusAfterDelay();
      return;
    }
    if (!validateEmail(email)) {
      setStatusType("error");
      setStatusMessage("Please enter a valid email address.");
      clearStatusAfterDelay();
      return;
    }

    setLoading(true);
    setStatusType(null);
    setStatusMessage("");

    try {
      const payload = {
        name: name.trim(),
        email: email.trim(),
        referrer: window.location.href,
        user_agent: navigator.userAgent,
      };

      const res = await fetch(WAITLIST_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      let data = {};
      try {
        data = await res.json();
      } catch (err) {
        // ignore parse errors
      }

      if (!res.ok) {
        const errMsg = data?.error || data?.message || "Failed to join waitlist.";
        throw new Error(errMsg);
      }

      setStatusType("ok");
      setStatusMessage("Thanks — you joined the waitlist! Check your email for confirmation.");
      setName("");
      setEmail("");
    } catch (err) {
      setStatusType("error");
      setStatusMessage(err.message || "Network error. Please try again.");
    } finally {
      setLoading(false);
      clearStatusAfterDelay();
    }
  }

  function clearStatusAfterDelay() {
    setTimeout(() => {
      setStatusType(null);
      setStatusMessage("");
    }, 4000);
  }

  return (
    <div className="waitlist-page bg-background">
      <header className="wait-hero">
        <h1 className="neon">Begin Your Run</h1>
        <p className="lead">Join the waitlist. Get early puzzle access, first founder drop, and priority invite.</p>

        <form className="wait-card" onSubmit={submit} aria-label="Join waitlist form">
          <div className="wait-inputs">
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

            <button type="submit" className="run-btn cta" disabled={loading}>
              {loading ? "Sending…" : "Join Waitlist →"}
            </button>
          </div>

          <div className="wait-benefits run-features">
            <div className="benefit run-feature">
              <span className="icon run-feature-icon">⚡</span>
              <div>
                <div className="b-title run-feature-title">Early Puzzle</div>
                <div className="b-sub run-feature-sub">First fragment access</div>
              </div>
            </div>

            <div className="benefit run-feature">
              <span className="icon run-feature-icon">🔒</span>
              <div>
                <div className="b-title run-feature-title">Founder Drop</div>
                <div className="b-sub run-feature-sub">Exclusive transmission</div>
              </div>
            </div>

            <div className="benefit run-feature">
              <span className="icon run-feature-icon">⏱️</span>
              <div>
                <div className="b-title run-feature-title">Priority Invite</div>
                <div className="b-sub run-feature-sub">First-mover status</div>
              </div>
            </div>
          </div>

          <div className={`wait-alert ${statusType === "ok" ? "ok" : statusType === "error" ? "err" : ""}`}>
            {statusType === "ok" && statusMessage}
            {statusType === "error" && statusMessage}
            {!statusType && <>&nbsp;</>}
          </div>
        </form>
      </header>

      <section className="access-structure container">
        <h2 className="section-title">
          Access Structure — <span className="neon">Complete Transparency</span>
        </h2>

        <div className="phase-card">
          <div className="phase-title">CURRENT PHASE: Waitlist (Now - Nov 2025)</div>
          <p className="phase-lines">
            ✓ Free XP accumulation • ✓ Referral leaderboard competition • ✓ Social engagement tasks • ✓ Streak tracking and rewards
          </p>
        </div>

        <h3 className="pricing-heading">Beta Launch Phase <span className="muted"> (November 2025)</span></h3>

        <div className="pricing-grid">
          {PRICING.map((p, i) => (
            <article key={i} className={`price-card ${p.popular ? "popular" : ""}`}>
              <div className="price-top">
                <div className="price-title">{p.title}</div>
                <div className="price-amount">{p.price}</div>
                <div className="price-sub">{p.subtitle}</div>
              </div>

              <ul className="price-perks">
                {p.perks.map((perk, idx) => (
                  <li key={idx}>{perk}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="faq container">
        <h2 className="section-title">Frequently Asked <span className="neon">Questions</span></h2>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFAQ === idx;
            return (
              <div key={idx} className={`faq-item ${isOpen ? "open" : ""}`}>
                <button
                  aria-expanded={isOpen}
                  className="faq-q"
                  onClick={() => setOpenFAQ(isOpen ? null : idx)}
                >
                  <span dangerouslySetInnerHTML={{ __html: item.q }} />
                  <svg className="chev" viewBox="0 0 24 24" width="20" height="20" aria-hidden>
                    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                </button>

                <div className="faq-a" aria-hidden={!isOpen}>
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}