import React from 'react';

const Hero = () => (
  <section
    style={{
      textAlign: 'center',
      background: `linear-gradient(135deg, var(--primary-blue), var(--primary-pink))`,
      color: '#1d1e22'
    }}
    data-aos="zoom-in"
  >
    <h1 style={{ fontSize: '3rem' }}>Unlock Your Cosmic Destiny</h1>
    <p style={{ fontSize: '1.25rem', margin: '20px 0' }}>
      Astrology • Tarot Reading • Horoscope Analysis
    </p>
    <button className="cta animate__animated animate__pulse animate__infinite">
      Book Your Reading
    </button>
  </section>
);

export default Hero;