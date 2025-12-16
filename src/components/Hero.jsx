import React, { useEffect, useRef, useState } from 'react';
import '../styles/Hero.css';

export default function Hero() {
  const [personasOpen, setPersonasOpen] = useState(false);
  const personasRef = useRef(null);

  
  useEffect(() => {
    function onDocClick(e) {
      if (personasRef.current && !personasRef.current.contains(e.target)) {
        setPersonasOpen(false);
      }
    }
    function onKey(e) {
      if (e.key === 'Escape') setPersonasOpen(false);
    }
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <section className="hero">
      <div className="hero-container container">
        { }
        <div className="hero-cta-wrapper">
          <button className="cta" aria-label="Begin your run">BEGIN YOUR RUN →</button>
        </div>

        { }
        <div className="hero-inner">
          <h1 className="hero-title">
            <span className="line top">NEW ERA OF</span>
            <span className="line bottom">
              <span className="highlight">OWNERSHIP</span>.
            </span>
          </h1>


        </div>

        { }
        <div className="hero-cards" aria-hidden>
          <div className="card card-back" />
          <div className="card card-middle" />
          <div className="card card-front" tabIndex="0" role="img" aria-label="Sample product card">
            <div className="card-dots">
              <span />
              <span />
              <span />
            </div>
            <div className="card-window" />
            <div className="card-logo">TRAIL</div>
          </div>
        </div>
      </div>
    </section>
  );
}