import React, { useEffect } from 'react';
import { useApp } from './context/AppContext';
import Home from './components/Home';
import ChefList from './components/ChefList';
import MealDetails from './components/MealDetails';
import Booking from './components/Booking';
import Cart from './components/Cart';
import Orders from './components/Orders';
import Profile from './components/Profile';
import Search from './components/Search';
import BottomNav from './components/BottomNav';

function AppRouter() {
  const { currentPage, selectedChef, selectedMeal } = useApp();

  // Auto-scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <Home />;
      case 'chefList': return <ChefList />;
      case 'mealDetails': return <MealDetails chef={selectedChef} />;
      case 'booking': return <Booking meal={selectedMeal} />;
      case 'cart': return <Cart />;
      case 'orders': return <Orders />;
      case 'profile': return <Profile />;
      case 'search': return <Search />;
      default: return <Home />;
    }
  };

  return (
    <>
      {renderPage()}
      <BottomNav />
    </>
  );
}

export default AppRouter;
