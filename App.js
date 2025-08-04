import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import PrankDetail from './pages/PrankDetail';
import './App.css';

function App() {
  const [torchOn, setTorchOn] = useState(false);
  const [activeEffect, setActiveEffect] = useState(null);

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route 
            path="/" 
            element={
              <Home 
                torchOn={torchOn} 
                setTorchOn={setTorchOn}
                activeEffect={activeEffect}
                setActiveEffect={setActiveEffect}
              />
            } 
          />
          <Route path="/prank/:id" element={<PrankDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;