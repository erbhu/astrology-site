import React from 'react';

const services = [
  {
    title: 'Tarot Card Reading',
    icon: <i className="fas fa-user-astronaut fa-2x"></i>,
    img: 'https://source.unsplash.com/400x300/?tarot'
  },
  {
    title: 'Personal Horoscope',
    icon: <i className="fas fa-star fa-2x"></i>,
    img: 'https://source.unsplash.com/400x300/?horoscope'
  },
  {
    title: 'Numerology Insights',
    icon: <i className="fas fa-calculator fa-2x"></i>,
    img: 'https://source.unsplash.com/400x300/?numerology'
  }
];

const Services = () => (
  <section id="services" data-aos="fade-up">
    <h2>Our Services</h2>
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '30px',
        flexWrap: 'wrap',
        marginTop: '40px'
      }}
    >
      {services.map((s, i) => (
        <div
          key={i}
          style={{
            background: '#fafafa',
            color: '#1d1e22',
            borderRadius: '12px',
            overflow: 'hidden',
            width: '320px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
          }}
          data-aos="flip-left"
          data-aos-delay={i * 200}
        >
          <img
            src={s.img}
            alt={s.title}
            style={{ width: '100%', height: '200px', objectFit: 'cover' }}
          />
          <div style={{ padding: '20px' }}>
            {s.icon}
            <h3 style={{ marginTop: '10px' }}>{s.title}</h3>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Services;