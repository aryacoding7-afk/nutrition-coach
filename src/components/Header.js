import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">
          <span className="logo-icon">🌿</span>
          <div className="logo-text">
            <span className="logo-name">Aahar</span>
            <span className="logo-tagline">AI Nutrition Coach</span>
          </div>
        </div>
        <div className="header-badge">Indian Diet • Personalised</div>
      </div>
    </header>
  );
}

export default Header;
