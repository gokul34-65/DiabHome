import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedChef, setSelectedChef] = useState(null);
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState({
    name: 'Guest User',
    email: 'user@example.com',
    phone: '+91 98765 43210'
  });

  const navigate = (page, data = null) => {
    setCurrentPage(page);
    if (page === 'mealDetails') setSelectedChef(data);
    if (page === 'booking') setSelectedMeal(data);
  };

  const addToCart = (item) => {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
      setCart(cart.map(c => 
        c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(c => c.id !== itemId));
  };

  const updateCartQuantity = (itemId, quantity) => {
    if (quantity === 0) {
      removeFromCart(itemId);
    } else {
      setCart(cart.map(c => c.id === itemId ? { ...c, quantity } : c));
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const addOrder = (order) => {
    const updatedOrder = {
      ...order,
      id: Date.now(),
      orderDate: new Date().toISOString(),
      status: 'confirmed'
    };

    setOrders([updatedOrder, ...orders]);

    // Simulate status updates
    setTimeout(() => {
      setOrders(prev => prev.map(o => 
        o.id === updatedOrder.id ? { ...o, status: 'preparing' } : o
      ));
    }, 5000);

    setTimeout(() => {
      setOrders(prev => prev.map(o => 
        o.id === updatedOrder.id ? { ...o, status: 'on-way' } : o
      ));
    }, 15000);

    setTimeout(() => {
      setOrders(prev => prev.map(o => 
        o.id === updatedOrder.id ? { ...o, status: 'delivered' } : o
      ));
    }, 30000);
  };

  return (
    <AppContext.Provider value={{
      currentPage,
      navigate,
      selectedChef,
      selectedMeal,
      cart,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      orders,
      addOrder,
      user,
      setUser
    }}>
      {children}
    </AppContext.Provider>
  );
};
