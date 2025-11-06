import React from 'react';
import { useApp } from '../context/AppContext';

function Cart() {
  const { navigate, cart, updateCartQuantity, clearCart } = useApp();

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    navigate('booking', { cartItems: cart });
  };

  return (
    <div className="cart-container">
      <header className="page-header">
        <button onClick={() => navigate('home')} className="back-button">←</button>
        <h1>Cart ({cart.length})</h1>
        {cart.length > 0 && (
          <button onClick={clearCart} className="clear-button">Clear</button>
        )}
      </header>

      {cart.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add meals from home chefs to get started</p>
          <button onClick={() => navigate('chefList')} className="cta-button">
            Browse Chefs
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p className="cart-chef">by {item.chef.name}</p>
                  <div className="nutrition-info">
                    <span className="nutrition-badge">🔥 {item.calories} cal</span>
                    <span className="nutrition-badge">🍚 {item.carbs}</span>
                  </div>
                </div>
                <div className="cart-item-action">
                  <p className="item-price">₹{item.price * item.quantity}</p>
                  <div className="quantity-control-small">
                    <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{total}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Fee</span>
              <span>₹30</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>₹{total + 30}</span>
            </div>
            <button onClick={handleCheckout} className="checkout-button">
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
