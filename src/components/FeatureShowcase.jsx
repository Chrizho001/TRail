import React from 'react';
import '../styles/FeatureShowcase.css';

export default function FeatureShowcase() {
  return (
    <section className="feature container">
      <h2 className="feature-title">
        ENTER THE <span className="italic">SIMULATION</span><br />
        BEFORE THE REST
      </h2>

      <div className="feature-image-wrap">
        <img src="/images/simulation.png" alt="Simulation room" />
      </div>
    </section>
  );
}