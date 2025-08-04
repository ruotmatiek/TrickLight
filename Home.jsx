import React from 'react';
import LightControls from '../components/LightControls';
import PrankList from '../components/PrankList';
import SensorControls from '../components/SensorControls';

const Home = ({ torchOn, setTorchOn, activeEffect, setActiveEffect }) => {
  return (
    <div className="home-container">
      <h1>TrickLight</h1>
      <p className="tagline">The ultimate prank flashlight app</p>
      
      <LightControls 
        torchOn={torchOn} 
        setTorchOn={setTorchOn}
        activeEffect={activeEffect}
      />
      
      <div className="controls-section">
        <SensorControls 
          setActiveEffect={setActiveEffect}
          torchOn={torchOn}
        />
        
        <PrankList 
          setActiveEffect={setActiveEffect}
          activeEffect={activeEffect}
          torchOn={torchOn}
        />
      </div>
    </div>
  );
};

export default Home;