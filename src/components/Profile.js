import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

function Profile() {
  const { navigate, user, setUser } = useApp();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState(user);

  const handleSave = () => {
    setUser(formData);
    setEditing(false);
    alert('Profile updated successfully!');
  };

  return (
    <div className="profile-container">
      <header className="page-header">
        <button onClick={() => navigate('home')} className="back-button">←</button>
        <h1>Profile</h1>
        {!editing && (
          <button onClick={() => setEditing(true)} className="edit-button">Edit</button>
        )}
      </header>

      <div className="profile-avatar-section">
        <div className="profile-avatar-large">👤</div>
        <h2>{user.name}</h2>
      </div>

      {editing ? (
        <div className="profile-form">
          <div className="form-group">
            <label>Name</label>
            <input 
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input 
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              className="form-input"
            />
          </div>
          <div className="profile-actions">
            <button onClick={handleSave} className="save-button">Save Changes</button>
            <button onClick={() => {
              setEditing(false);
              setFormData(user);
            }} className="cancel-button">Cancel</button>
          </div>
        </div>
      ) : (
        <div className="profile-info">
          <div className="info-item">
            <span className="info-label">Email</span>
            <span className="info-value">{user.email}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Phone</span>
            <span className="info-value">{user.phone}</span>
          </div>
        </div>
      )}

      <div className="profile-menu">
        <button className="menu-item" onClick={() => navigate('orders')}>
          <span>📦 My Orders</span>
          <span>→</span>
        </button>
        <button className="menu-item">
          <span>🏠 Saved Addresses</span>
          <span>→</span>
        </button>
        <button className="menu-item">
          <span>❤️ Favorites</span>
          <span>→</span>
        </button>
        <button className="menu-item">
          <span>⚙️ Settings</span>
          <span>→</span>
        </button>
        <button className="menu-item">
          <span>ℹ️ About DiabHome</span>
          <span>→</span>
        </button>
        <button className="menu-item logout">
          <span>🚪 Logout</span>
        </button>
      </div>
    </div>
  );
}

export default Profile;
