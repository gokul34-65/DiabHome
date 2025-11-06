import React from 'react';
import './App.css';
import { AppProvider } from './context/AppContext';
import AppRouter from './AppRouter';

function App() {
  return (
    <AppProvider>
      <div className="App">
        <AppRouter />
      </div>
    </AppProvider>
  );
}

export default App;
