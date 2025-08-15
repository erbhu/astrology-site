import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import 'aos/dist/aos.css';
import AOS from 'aos';

// Initialize AOS
AOS.init({ duration: 800, once: true });

ReactDOM.render(<App />, document.getElementById('root'));