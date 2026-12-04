import React from 'react';
import './Categories.css';

const categories = [
  { id: 1, name: 'Pizza', icon: '🍕' },
  { id: 2, name: 'Burgers', icon: '🍔' },
  { id: 3, name: 'Biryani', icon: '🍛' },
  { id: 4, name: 'Desserts', icon: '🍰' },
];

function Categories() {
  return (
    <section className="categories-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-tag">EXPLORE</span>
            <h2 className="section-title">Browse by category</h2>
          </div>
          <p className="section-subtitle">Something delicious for every craving</p>
        </div>

        <div className="categories-grid">
          {categories.map((category) => (
            <div key={category.id} className="category-card">
              <div className="category-icon-circle">{category.icon}</div>
              <h3 className="category-name">{category.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;