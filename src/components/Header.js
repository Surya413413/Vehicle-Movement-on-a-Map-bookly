import React, { useState } from 'react';
import './Header.css';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <h2 className="title">Google Map Vehicle Live Tracking Simulation</h2>

      <div className="profile-section">
        <img
          src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
          alt="profile"
          className="profile-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        />

        {menuOpen && (
          <div className="dropdown">
            <p>Profile</p>
            <p>My Account</p>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
