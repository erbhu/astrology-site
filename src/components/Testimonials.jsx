import React from 'react';

const testimonials = [
  { text: "This reading opened my eyes to new paths in life.", author: "Priya" },
  { text: "Astrology Insights provided clarity I never imagined.", author: "Rahul" },
  { text: "The tarot session was eerily accurate and enlightening.", author: "Sneha" }
];

const Testimonials = () => (
  <section id="testimonials" data-aos="fade-up">
    <h2>What Clients Say</h2>
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '20px',
        flexWrap: 'wrap',
        marginTop: '40px'
      }}
    >
      {testimonials.map((t, i) => (
        <div
          key={i}
          style={{
            background: 'var(--primary-blue)',
            padding: '20px',
            borderRadius: '10px',
            width: '280px',
            color: '#1d1e22'
          }}
          data-aos="zoom-in"
          data-aos-delay={i * 200}
        >
          <p style={{ fontStyle: 'italic' }}>"{t.text}"</p>
          <p style={{ textAlign: 'right', marginTop: '10px', fontWeight: 600 }}>
            — {t.author}
          </p>
        </div>
      ))}
    </div>
  </section>
);

export default Testimonials;