import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import OrderTracking from './OrderTracking';

function Orders() {
  const { navigate, orders } = useApp();
  const [selectedOrder, setSelectedOrder] = useState(null);

  const getStatusColor = (status) => {
    switch(status) {
      case 'confirmed': return '#4caf50';
      case 'preparing': return '#ff9800';
      case 'on-way': return '#2196f3';
      case 'delivered': return '#2e7d32';
      default: return '#757575';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  if (selectedOrder) {
    return (
      <div className="orders-container">
        <header className="page-header">
          <button onClick={() => setSelectedOrder(null)} className="back-button">←</button>
          <h1>Track Order</h1>
        </header>
        <OrderTracking order={selectedOrder} />
      </div>
    );
  }

  return (
    <div className="orders-container">
      <header className="page-header">
        <button onClick={() => navigate('home')} className="back-button">←</button>
        <h1>My Orders</h1>
      </header>

      {orders.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📦</div>
          <h2>No orders yet</h2>
          <p>Book your first diabetic-friendly meal</p>
          <button onClick={() => navigate('chefList')} className="cta-button">
            Browse Chefs
          </button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div>
                  <h3>Order #{order.id.toString().slice(-6)}</h3>
                  <p className="order-date">{formatDate(order.orderDate)}</p>
                </div>
                <span className="order-status" style={{ background: getStatusColor(order.status) }}>
                  {order.status}
                </span>
              </div>
              
              <div className="order-items">
                {order.items.map((item, idx) => (
                  <div key={idx} className="order-item-row">
                    <span>{item.name} x{item.quantity}</span>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="order-details">
                <p><strong>Delivery:</strong> {order.deliveryDate} at {order.deliveryTime}</p>
                <p><strong>Address:</strong> {order.address}</p>
                <p><strong>Payment:</strong> {order.paymentMethod?.toUpperCase() || 'UPI'}</p>
              </div>

              <div className="order-footer">
                <span className="order-total">Total: ₹{order.total}</span>
                <div className="order-actions">
                  {order.status !== 'delivered' && (
                    <button 
                      className="track-button"
                      onClick={() => setSelectedOrder(order)}
                    >
                      Track 🛵
                    </button>
                  )}
                  <button className="reorder-button">Reorder</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;
