import React from 'react';

const Header = () => (
  <header
    style={{
      background: 'var(--dark-bg)',
      padding: '20px 40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}
    data-aos="fade-down"
  >
    <h2 style={{ fontWeight: 800 }}>🔮 AstroTarot</h2>
    <nav>
      <a href="#services" style={{ margin: '0 15px' }}>Services</a>
      <a href="#testimonials" style={{ margin: '0 15px' }}>Testimonials</a>
      <a href="#contact" style={{ margin: '0 15px' }}>Contact</a>
    </nav>
  </header>
);

export default Header;