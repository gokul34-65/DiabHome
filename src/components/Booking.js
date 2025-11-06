import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

function Booking({ meal }) {
  const { navigate, addOrder, clearCart, cart } = useApp();
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [address, setAddress] = useState('');
  const [bookingType, setBookingType] = useState('once');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);

  const isCartBooking = meal?.cartItems;
  const items = isCartBooking ? meal.cartItems : [{ ...meal, quantity: 1 }];
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = 30;
  const finalTotal = total + deliveryFee;

  if (!meal) {
    navigate('home');
    return null;
  }

  const handlePayment = () => {
    if (!upiId && !cardNumber) {
      alert('Please enter payment details');
      return;
    }

    setPaymentProcessing(true);

    setTimeout(() => {
      const order = {
        items,
        deliveryDate: date,
        deliveryTime: time,
        address,
        phone,
        bookingType,
        total: finalTotal,
        deliveryFee,
        paymentMethod,
        paymentId: Math.random().toString(36).substr(2, 9).toUpperCase(),
        deliveryPartner: {
          name: 'Ravi Kumar',
          phone: '+91 98765 43210',
          rating: 4.7,
          vehicle: '🛵 Hero MotoCorp'
        },
        trackingStatus: 'confirmed'
      };

      addOrder(order);
      if (isCartBooking) clearCart();

      setPaymentProcessing(false);
      alert(`✓ Payment successful!\n\nOrder ID: ${order.paymentId}`);
      navigate('orders');
    }, 2000);
  };

  const handleBooking = () => {
    if (!date || !time || !address || !phone) {
      alert('Please fill in all fields');
      return;
    }
    setShowPaymentForm(true);
  };

  return (
    <div className="booking-container">
      <header className="page-header">
        <button onClick={() => navigate(isCartBooking ? 'cart' : 'mealDetails', meal.chef)} className="back-button">←</button>
        <h1>Checkout</h1>
      </header>

      {!showPaymentForm ? (
        <>
          <div className="booking-items-summary">
            <h3>Order Summary</h3>
            {items.map((item, idx) => (
              <div key={idx} className="booking-item">
                <span>{item.name} x {item.quantity}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="booking-form">
            <div className="form-group">
              <label>Booking Type</label>
              <div className="booking-type-buttons">
                <button 
                  className={`type-btn ${bookingType === 'once' ? 'active' : ''}`}
                  onClick={() => setBookingType('once')}
                >
                  One-time
                </button>
                <button 
                  className={`type-btn ${bookingType === 'subscription' ? 'active' : ''}`}
                  onClick={() => setBookingType('subscription')}
                >
                  Daily
                </button>
                <button 
                  className={`type-btn ${bookingType === 'weekly' ? 'active' : ''}`}
                  onClick={() => setBookingType('weekly')}
                >
                  Weekly
                </button>
              </div>
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input 
                type="tel" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>Delivery Address</label>
              <textarea 
                value={address} 
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your delivery address with landmark"
                className="form-textarea"
                rows="3"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Delivery Date</label>
                <input 
                  type="date" 
                  value={date} 
                  onChange={(e) => setDate(e.target.value)}
                  className="form-input"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div className="form-group">
                <label>Time Slot</label>
                <select 
                  value={time} 
                  onChange={(e) => setTime(e.target.value)}
                  className="form-input"
                >
                  <option value="">Select</option>
                  <option value="8:00-9:00 AM">8:00-9:00 AM</option>
                  <option value="12:00-1:00 PM">12:00-1:00 PM</option>
                  <option value="7:00-8:00 PM">7:00-8:00 PM</option>
                </select>
              </div>
            </div>

            <div className="booking-total-section">
              <div className="total-row">
                <span>Subtotal</span>
                <span>₹{total}</span>
              </div>
              <div className="total-row">
                <span>Delivery Fee</span>
                <span>₹{deliveryFee}</span>
              </div>
              <div className="total-row grand-total">
                <span>Total</span>
                <span>₹{finalTotal}</span>
              </div>
            </div>

            <button 
              onClick={handleBooking}
              className="confirm-button"
            >
              Proceed to Payment
            </button>
          </div>
        </>
      ) : (
        <div className="payment-container">
          <div className="payment-summary">
            <h3>Order ID: #{Math.random().toString(36).substr(2, 9).toUpperCase()}</h3>
            <p>Amount: ₹{finalTotal}</p>
          </div>

          <div className="payment-methods">
            <h4>Payment Method</h4>
            <div className="payment-options">
              <button 
                className={`payment-btn ${paymentMethod === 'upi' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('upi')}
              >
                <span className="payment-icon">📱</span>
                <span>UPI</span>
              </button>
              <button 
                className={`payment-btn ${paymentMethod === 'card' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('card')}
              >
                <span className="payment-icon">💳</span>
                <span>Card</span>
              </button>
              <button 
                className={`payment-btn ${paymentMethod === 'wallet' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('wallet')}
              >
                <span className="payment-icon">💰</span>
                <span>Wallet</span>
              </button>
              <button 
                className={`payment-btn ${paymentMethod === 'netbanking' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('netbanking')}
              >
                <span className="payment-icon">🏦</span>
                <span>NetBanking</span>
              </button>
            </div>
          </div>

          {paymentMethod === 'upi' && (
            <div className="payment-form-section">
              <div className="form-group">
                <label>UPI ID</label>
                <input 
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="yourname@paytm"
                  className="form-input"
                />
              </div>
            </div>
          )}

          {paymentMethod === 'card' && (
            <div className="payment-form-section">
              <div className="form-group">
                <label>Card Number</label>
                <input 
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value.replace(/\s/g, '').slice(0, 16))}
                  placeholder="1234 5678 9012 3456"
                  className="form-input"
                  maxLength="19"
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>MM/YY</label>
                  <input type="text" placeholder="03/25" className="form-input" />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input type="text" placeholder="123" className="form-input" />
                </div>
              </div>
            </div>
          )}

          {(paymentMethod === 'wallet' || paymentMethod === 'netbanking') && (
            <div className="payment-form-section">
              <p className="payment-info">
                You will be redirected to {paymentMethod === 'wallet' ? 'your wallet' : 'your bank'} portal to complete the payment.
              </p>
            </div>
          )}

          <div className="payment-summary-final">
            <div className="summary-item">
              <span>Subtotal</span>
              <span>₹{total}</span>
            </div>
            <div className="summary-item">
              <span>Delivery</span>
              <span>₹{deliveryFee}</span>
            </div>
            <div className="summary-item total">
              <span>Total Amount</span>
              <span>₹{finalTotal}</span>
            </div>
          </div>

          <button 
            onClick={handlePayment}
            className="pay-button"
            disabled={paymentProcessing}
          >
            {paymentProcessing ? '⏳ Processing Payment...' : `Pay ₹${finalTotal}`}
          </button>

          <button 
            onClick={() => setShowPaymentForm(false)}
            className="back-to-details"
          >
            Back to Details
          </button>
        </div>
      )}
    </div>
  );
}

export default Booking;
