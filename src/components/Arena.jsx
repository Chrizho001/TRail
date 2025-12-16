import React from 'react';
import '../styles/Arena.css';

const testimonials = [
  {
    id: 't1',
    handle: '@TECHFLEXSG',
    arrow: '↗',
    text:
      'Joined TRAIL waitlist for content angles. Day one: claimed first puzzle fragment, documented the unlock sequence. Result: 23K views on TikTok, 400+ waitlist signups through my referral code.'
  },
  {
    id: 't2',
    handle: '@TECHFLEXSG',
    arrow: '↗',
    text:
      'Early positioning = content gold. Claimed first puzzle fragment, documented proof. Result: virality & new followers, plus early access wins.'
  }
];

export default function Arena() {
  return (
    <section className="arena" aria-labelledby="arena-heading">
      <div className="container">
        <h2 id="arena-heading" className="arena-title">
          Live from the arena: <span>positioning wins</span>
        </h2>

        { }
        <div className="testimonials-wrap" aria-hidden="false">
          <div
            className="testimonials-slider"
            role="list"
            aria-label="Member testimonials — continuously scrolling"
          >
            { }
            <div className="testimonials-track" role="presentation">
              {testimonials.map((t) => (
                <article className="test-card" key={`${t.id}-a`} role="listitem" tabIndex={0}>
                  <div className="t-head">
                    <span className="arrow" aria-hidden>
                      {t.arrow}
                    </span>
                    <span className="handle">{t.handle}</span>
                  </div>
                  <p className="t-body">{t.text}</p>
                </article>
              ))}
            </div>

            { }
            <div className="testimonials-track" role="presentation" aria-hidden="true">
              {testimonials.map((t) => (
                <article className="test-card" key={`${t.id}-b`} aria-hidden="true" tabIndex={-1}>
                  <div className="t-head">
                    <span className="arrow" aria-hidden>
                      {t.arrow}
                    </span>
                    <span className="handle">{t.handle}</span>
                  </div>
                  <p className="t-body">{t.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        { }
      </div>
    </section>
  );
}