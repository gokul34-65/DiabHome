import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { chefs, meals as allMeals } from '../data/mockData';

function Search() {
  const { navigate } = useApp();
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState('all');

  const allMealsList = Object.values(allMeals).flat();

  const searchResults = {
    chefs: chefs.filter(chef => 
      chef.name.toLowerCase().includes(query.toLowerCase()) ||
      chef.specialty.toLowerCase().includes(query.toLowerCase()) ||
      chef.location.toLowerCase().includes(query.toLowerCase())
    ),
    meals: allMealsList.filter(meal =>
      meal.name.toLowerCase().includes(query.toLowerCase()) ||
      meal.description.toLowerCase().includes(query.toLowerCase())
    )
  };

  const displayResults = searchType === 'all' 
    ? [...searchResults.chefs, ...searchResults.meals]
    : searchResults[searchType];

  return (
    <div className="search-container">
      <header className="page-header">
        <button onClick={() => navigate('home')} className="back-button">←</button>
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input 
            type="text"
            placeholder="Search chefs or meals..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
            autoFocus
          />
        </div>
      </header>

      <div className="search-filters">
        <button 
          className={`filter-btn ${searchType === 'all' ? 'active' : ''}`}
          onClick={() => setSearchType('all')}
        >
          All
        </button>
        <button 
          className={`filter-btn ${searchType === 'chefs' ? 'active' : ''}`}
          onClick={() => setSearchType('chefs')}
        >
          Chefs
        </button>
        <button 
          className={`filter-btn ${searchType === 'meals' ? 'active' : ''}`}
          onClick={() => setSearchType('meals')}
        >
          Meals
        </button>
      </div>

      {query.length === 0 ? (
        <div className="search-empty">
          <div className="empty-icon">🔍</div>
          <p>Search for home chefs or meals</p>
        </div>
      ) : (
        <div className="search-results">
          <p className="results-count">
            {searchResults.chefs.length + searchResults.meals.length} results found
          </p>

          {(searchType === 'all' || searchType === 'chefs') && searchResults.chefs.length > 0 && (
            <div className="results-section">
              <h3>Chefs</h3>
              {searchResults.chefs.map(chef => (
                <div 
                  key={chef.id} 
                  className="search-result-item"
                  onClick={() => navigate('mealDetails', chef)}
                >
                  <div className="result-icon">{chef.image}</div>
                  <div className="result-info">
                    <h4>{chef.name}</h4>
                    <p>{chef.specialty} • {chef.location}</p>
                    <p className="rating">⭐ {chef.rating}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {(searchType === 'all' || searchType === 'meals') && searchResults.meals.length > 0 && (
            <div className="results-section">
              <h3>Meals</h3>
              {searchResults.meals.map(meal => {
                const chef = chefs.find(c => c.id === meal.chefId);
                return (
                  <div 
                    key={meal.id} 
                    className="search-result-item"
                    onClick={() => navigate('mealDetails', chef)}
                  >
                    <div className="result-icon">🍽️</div>
                    <div className="result-info">
                      <h4>{meal.name}</h4>
                      <p>{meal.description}</p>
                      <p className="meal-meta">
                        <span>₹{meal.price}</span>
                        <span>• {meal.carbs}</span>
                        <span>• {meal.calories} cal</span>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Search;
