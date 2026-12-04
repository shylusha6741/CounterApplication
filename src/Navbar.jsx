import React from 'react';
import './Navbar.css';

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="navbar-logo">
          Shylusha's <span>FoodieHub.</span>
        </a>

        <nav className="navbar-links">
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#offers">Offers</a>
          <a href="#about">About</a>
        </nav>

        <button type="button" className="navbar-login-btn">
          Login
        </button>
      </div>
    </header>
  );
}

export default Navbar;