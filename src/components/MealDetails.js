import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { meals as allMeals } from '../data/mockData';

function MealDetails({ chef }) {
  const { navigate, addToCart } = useApp();
  const [category, setCategory] = useState('all');

  if (!chef) {
    navigate('chefList');
    return null;
  }

  const chefMeals = allMeals[chef.id] || [];
  const filteredMeals = category === 'all' 
    ? chefMeals 
    : chefMeals.filter(m => m.category === category);

  const categories = ['all', ...new Set(chefMeals.map(m => m.category))];

  // Mock reviews
  const reviews = [
    { id: 1, name: 'Rajesh K.', rating: 5, comment: 'Amazing quality! Very fresh and tasty.', date: '2 days ago' },
    { id: 2, name: 'Priya S.', rating: 5, comment: 'Perfect portions, carbs counted accurately.', date: '1 week ago' },
    { id: 3, name: 'Amit P.', rating: 4, comment: 'Great service, minor delay once.', date: '2 weeks ago' },
    { id: 4, name: 'Neha M.', rating: 5, comment: 'Best diabetic-friendly meals in the city!', date: '3 weeks ago' }
  ];

  const handleAddToCart = (meal) => {
    addToCart({ ...meal, chef });
    alert(`${meal.name} added to cart!`);
  };

  return (
    <div className="meal-details-container">
      <header className="page-header">
        <button onClick={() => navigate('chefList')} className="back-button">←</button>
        <h1>Menu</h1>
        <button onClick={() => navigate('cart')} className="icon-button">🛒</button>
      </header>

      <div className="chef-banner">
        <div className="chef-avatar-large">{chef.image}</div>
        <div className="chef-banner-info">
          <h2>{chef.name}</h2>
          <p className="specialty">{chef.specialty}</p>
          <p className="location">📍 {chef.location}</p>
          <div className="chef-meta">
            <span>⭐ {chef.rating}</span>
            <span>• {chef.mealsServed} meals</span>
          </div>
        </div>
      </div>

      {/* FSSAI Compliance Badges */}
      <div className="compliance-section">
        <h4>Safety & Compliance</h4>
        <div className="compliance-badges">
          <span className="badge fssai">
            <span className="badge-icon">✓</span>
            FSSAI Registered
          </span>
          <span className="badge training">
            <span className="badge-icon">✓</span>
            Hygiene Trained
          </span>
          <span className="badge verified">
            <span className="badge-icon">✓</span>
            ID Verified
          </span>
        </div>
      </div>

      <div className="category-tabs">
        {categories.map(cat => (
          <button
            key={cat}
            className={`category-tab ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat === 'all' ? 'All' : cat}
          </button>
        ))}
      </div>

      <div className="meal-list">
        {filteredMeals.map(meal => (
          <div key={meal.id} className="meal-card">
            <div className="meal-info">
              <h3>{meal.name}</h3>
              <p className="meal-description">{meal.description}</p>
              <div className="nutrition-info">
                <span className="nutrition-badge">🔥 {meal.calories} cal</span>
                <span className="nutrition-badge">🍚 {meal.carbs}</span>
              </div>
            </div>
            <div className="meal-action">
              <p className="price">₹{meal.price}</p>
              <div className="meal-buttons">
                <button 
                  onClick={() => handleAddToCart(meal)} 
                  className="add-cart-button"
                >
                  Add
                </button>
                <button 
                  onClick={() => navigate('booking', { ...meal, chef })} 
                  className="book-button"
                >
                  Book
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Reviews Section */}
      <div className="reviews-container">
        <div className="reviews-header">
          <h3>⭐ Customer Reviews ({reviews.length})</h3>
          <p className="rating-summary">{chef.rating} out of 5</p>
        </div>

        <div className="reviews-list">
          {reviews.map(review => (
            <div key={review.id} className="review-card">
              <div className="review-header">
                <div className="reviewer-info">
                  <span className="reviewer-avatar">{review.name.charAt(0)}</span>
                  <div>
                    <p className="reviewer-name">{review.name}</p>
                    <p className="review-date">{review.date}</p>
                  </div>
                </div>
                <span className="review-rating">{'⭐'.repeat(review.rating)}</span>
              </div>
              <p className="review-comment">{review.comment}</p>
              <span className="verified-badge">✓ Verified Purchase</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MealDetails;
