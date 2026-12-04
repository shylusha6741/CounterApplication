import React from 'react';
import './Banner.css';

function Banner() {
  return (
    <section className="banner" id="home">
      <div className="container banner-grid">
        <div className="banner-content">
          <span className="banner-tag">GOOD FOOD, GOOD MOOD</span>
          <h1 className="banner-heading">
            {/* Delicious food,
            <br />
            delivered to your
            <br />
            door! */}
            Cravings Deserve,
            <br />
            Something Extraordinary.
          </h1>
          <p className="banner-description">
            Discover your favourite meals from the best restaurants around you.
          </p>

          <div className="banner-search-box">
            <span className="search-icon" aria-hidden="true">
              🔍
            </span>
            <input
              type="text"
              placeholder="Search your favourite food..."
              aria-label="Search your favourite food"
            />
            <button type="button" className="banner-search-btn">
              Search
            </button>
          </div>
        </div>

        <div className="banner-image-wrapper">
          <div className="banner-image-frame">
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80"
              alt="Freshly baked wood-fired pizza"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banner;