import React from 'react';
import { useApp } from '../context/AppContext';

function BottomNav() {
  const { currentPage, navigate, cart, orders } = useApp();

  const navItems = [
    { id: 'home', icon: '🏠', label: 'Home' },
    { id: 'chefList', icon: '👨‍🍳', label: 'Chefs' },
    { id: 'cart', icon: '🛒', label: 'Cart', badge: cart.length },
    { id: 'orders', icon: '📦', label: 'Orders', badge: orders.length },
    { id: 'profile', icon: '👤', label: 'Profile' }
  ];

  return (
    <div className="bottom-nav">
      {navItems.map(item => (
        <button
          key={item.id}
          className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
          onClick={() => navigate(item.id)}
        >
          <div className="nav-icon-wrapper">
            <span className="nav-icon">{item.icon}</span>
            {item.badge > 0 && <span className="nav-badge">{item.badge}</span>}
          </div>
          <span className="nav-label">{item.label}</span>
        </button>
      ))}
    </div>
  );
}

export default BottomNav;
