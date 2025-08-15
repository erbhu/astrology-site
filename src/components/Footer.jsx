import React from 'react';

const Footer = () => (
  <footer
    id="contact"
    style={{
      background: '#151516',
      padding: '40px 20px',
      textAlign: 'center',
      color: '#888'
    }}
    data-aos="fade-up"
  >
    <p>© 2025 AstroTarot. All rights reserved.</p>
    <p>
      Follow us on{' '}
      <a href="#" style={{ margin: '0 10px' }}>
        <i className="fab fa-instagram"></i>
      </a>
      <a href="#" style={{ margin: '0 10px' }}>
        <i className="fab fa-facebook"></i>
      </a>
    </p>
  </footer>
);

export default Footer;