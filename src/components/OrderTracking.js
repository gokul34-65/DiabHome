import React, { useState, useEffect } from 'react';

function OrderTracking({ order }) {
  const [deliveryProgress, setDeliveryProgress] = useState(20);
  const [currentLocation, setCurrentLocation] = useState({
    lat: 12.9716 + (Math.random() - 0.5) * 0.01,
    lng: 77.5946 + (Math.random() - 0.5) * 0.01
  });
  const [chefLocation] = useState({
    lat: 12.9716,
    lng: 77.5946
  });
  const [userLocation] = useState({
    lat: 12.9352,
    lng: 77.6245
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setDeliveryProgress(prev => {
        if (prev < 100) {
          setCurrentLocation(prev => ({
            lat: prev.lat + (userLocation.lat - prev.lat) * 0.05,
            lng: prev.lng + (userLocation.lng - prev.lng) * 0.05
          }));
          return prev + Math.random() * 15;
        }
        return prev;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [userLocation]);

  const calculateDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return (R * c).toFixed(1);
  };

  const distance = calculateDistance(
    currentLocation.lat,
    currentLocation.lng,
    userLocation.lat,
    userLocation.lng
  );

  const eta = Math.ceil(distance * 3);

  const getDeliveryStatus = () => {
    if (deliveryProgress < 20) return 'Preparing at chef\'s place';
    if (deliveryProgress < 60) return 'Out for delivery';
    if (deliveryProgress < 100) return 'Near your location';
    return 'Delivered';
  };

  return (
    <div className="order-tracking-container">
      <div className="tracking-map">
        <div className="map-visualization">
          <svg className="map-grid" viewBox="0 0 100 100">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#e9ecef" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>

          <div 
            className="map-pin destination" 
            style={{
              left: `${((userLocation.lng - 77.6) / 0.03) * 100}%`,
              top: `${((12.95 - userLocation.lat) / 0.02) * 100}%`
            }}
          >
            <span className="pin-icon">📍</span>
            <p className="pin-label">Your Location</p>
          </div>

          <div 
            className="map-pin chef" 
            style={{
              left: `${((chefLocation.lng - 77.6) / 0.03) * 100}%`,
              top: `${((12.95 - chefLocation.lat) / 0.02) * 100}%`
            }}
          >
            <span className="pin-icon">👨‍🍳</span>
            <p className="pin-label">Chef</p>
          </div>

          <div 
            className="map-pin delivery-partner" 
            style={{
              left: `${((currentLocation.lng - 77.6) / 0.03) * 100}%`,
              top: `${((12.95 - currentLocation.lat) / 0.02) * 100}%`
            }}
          >
            <span className="pin-icon">🛵</span>
          </div>

          <svg className="route-line" viewBox="0 0 100 100" preserveAspectRatio="none">
            <line 
              x1={((chefLocation.lng - 77.6) / 0.03) * 100}
              y1={((12.95 - chefLocation.lat) / 0.02) * 100}
              x2={((currentLocation.lng - 77.6) / 0.03) * 100}
              y2={((12.95 - currentLocation.lat) / 0.02) * 100}
              stroke="#4a7c59"
              strokeWidth="2"
              strokeDasharray="5,5"
            />
            <line 
              x1={((currentLocation.lng - 77.6) / 0.03) * 100}
              y1={((12.95 - currentLocation.lat) / 0.02) * 100}
              x2={((userLocation.lng - 77.6) / 0.03) * 100}
              y2={((12.95 - userLocation.lat) / 0.02) * 100}
              stroke="#d3d3d3"
              strokeWidth="2"
              strokeDasharray="5,5"
            />
          </svg>
        </div>
      </div>

      <div className="delivery-partner-card">
        <div className="partner-header">
          <div className="partner-avatar">🛵</div>
          <div className="partner-info">
            <h3>{order?.deliveryPartner?.name || 'Ravi Kumar'}</h3>
            <p>Delivery Partner • {order?.deliveryPartner?.rating || 4.7} ⭐</p>
          </div>
          <div className="partner-actions">
            <button className="action-btn">📞</button>
            <button className="action-btn">💬</button>
          </div>
        </div>
      </div>

      <div className="status-timeline">
        <div className="status-info">
          <h4>{getDeliveryStatus()}</h4>
          <p className="eta">ETA: {eta} mins • {distance} km away</p>
        </div>

        <div className="timeline-steps">
          <div className={`timeline-step ${deliveryProgress >= 0 ? 'completed' : ''}`}>
            <div className="step-dot">✓</div>
            <p className="step-label">Order Confirmed</p>
            <p className="step-time">5:30 PM</p>
          </div>

          <div className={`timeline-step ${deliveryProgress >= 25 ? 'completed' : deliveryProgress >= 20 ? 'active' : ''}`}>
            <div className="step-dot">{deliveryProgress >= 25 ? '✓' : '⏱️'}</div>
            <p className="step-label">Preparing</p>
            <p className="step-time">{deliveryProgress >= 25 ? '5:45 PM' : 'In progress'}</p>
          </div>

          <div className={`timeline-step ${deliveryProgress >= 60 ? 'completed' : deliveryProgress >= 25 ? 'active' : ''}`}>
            <div className="step-dot">{deliveryProgress >= 60 ? '✓' : deliveryProgress >= 25 ? '🛵' : ''}</div>
            <p className="step-label">On the way</p>
            <p className="step-time">{deliveryProgress >= 60 ? '5:55 PM' : 'Soon'}</p>
          </div>

          <div className={`timeline-step ${deliveryProgress >= 100 ? 'completed' : ''}`}>
            <div className="step-dot">{deliveryProgress >= 100 ? '✓' : ''}</div>
            <p className="step-label">Delivered</p>
            <p className="step-time">---</p>
          </div>
        </div>
      </div>

      <div className="progress-section">
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${Math.min(deliveryProgress, 100)}%` }}
          ></div>
        </div>
        <p className="progress-text">{Math.min(Math.round(deliveryProgress), 100)}% complete</p>
      </div>

      <div className="tracking-order-details">
        <h4>Order Details</h4>
        {order?.items?.map((item, idx) => (
          <div key={idx} className="tracking-item">
            <span>{item.name} x{item.quantity}</span>
            <span>₹{item.price * item.quantity}</span>
          </div>
        ))}
        <div className="tracking-total">
          <span>Total</span>
          <span>₹{order?.total || 0}</span>
        </div>
      </div>

      <button className="support-button">
        💬 Need Help?
      </button>
    </div>
  );
}

export default OrderTracking;
