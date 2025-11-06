import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { chefs } from '../data/mockData';

function ChefList() {
  const { navigate } = useApp();
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('rating');

  const filteredChefs = chefs
    .filter(chef => {
      if (filter === 'available') return chef.available;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'meals') return b.mealsServed - a.mealsServed;
      return 0;
    });

  return (
    <div className="chef-list-container">
      <header className="page-header">
        <button onClick={() => navigate('home')} className="back-button">←</button>
        <h1>Home Chefs</h1>
        <button onClick={() => navigate('search')} className="icon-button">🔍</button>
      </header>

      <div className="filter-section">
        <div className="filter-bar">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({chefs.length})
          </button>
          <button 
            className={`filter-btn ${filter === 'available' ? 'active' : ''}`}
            onClick={() => setFilter('available')}
          >
            Available ({chefs.filter(c => c.available).length})
          </button>
        </div>
        <select className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="rating">Top Rated</option>
          <option value="meals">Most Popular</option>
        </select>
      </div>

      <div className="chef-grid">
        {filteredChefs.map(chef => (
          <div 
            key={chef.id} 
            className={`chef-card ${!chef.available ? 'unavailable' : ''}`}
            onClick={() => chef.available && navigate('mealDetails', chef)}
          >
            <div className="chef-card-header">
              <div className="chef-avatar">{chef.image}</div>
              <div className="chef-rating">
                <span className="star">⭐</span>
                <span className="rating-value">{chef.rating}</span>
              </div>
            </div>
            <div className="chef-info">
              <h3>{chef.name}</h3>
              <p className="specialty">{chef.specialty}</p>
              <p className="location">📍 {chef.location}</p>
              <p className="description">{chef.description}</p>
              <div className="chef-stats">
                <span>{chef.mealsServed} meals served</span>
              </div>
              {!chef.available && <span className="unavailable-badge">Currently Unavailable</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ChefList;
