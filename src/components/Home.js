import React from 'react';
import { useApp } from '../context/AppContext';

function Home() {
  const { navigate } = useApp();

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>🏠 DiabHome</h1>
        <p>Diabetic-friendly home-cooked meals</p>
      </header>

      <div className="search-bar-home" onClick={() => navigate('search')}>
        <span className="search-icon">🔍</span>
        <span className="search-placeholder">Search for chefs or meals...</span>
      </div>

      <div className="hero-section">
        <h2>Healthy meals from trusted home chefs</h2>
        <p className="hero-subtitle">Portion-controlled • Low-GI • Nutritionally balanced</p>
        <button onClick={() => navigate('chefList')} className="cta-button">
          Browse Home Chefs
        </button>
      </div>

      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">🏠</div>
          <h3>Home Chefs</h3>
          <p>Vetted homemakers cooking fresh meals</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📊</div>
          <h3>Nutrition Info</h3>
          <p>Carb counts & portion control</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📅</div>
          <h3>By Appointment</h3>
          <p>Book daily or weekly subscriptions</p>
        </div>
      </div>

      <div className="stats-section">
        <div className="stat-item">
          <h3>90M+</h3>
          <p>Indians with diabetes</p>
        </div>
        <div className="stat-item">
          <h3>200+</h3>
          <p>Verified home chefs</p>
        </div>
        <div className="stat-item">
          <h3>10K+</h3>
          <p>Meals served</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
