import React, { useEffect, useState } from 'react';
import { triggerLightEffect } from '../services/lightEffects';

const SensorControls = ({ setActiveEffect, torchOn }) => {
  const [shakeEnabled, setShakeEnabled] = useState(false);
  const [clapEnabled, setClapEnabled] = useState(false);
  const [proximityEnabled, setProximityEnabled] = useState(false);
  
  // Shake detection
  useEffect(() => {
    if (!shakeEnabled || !torchOn) return;
    
    let lastUpdate = 0;
    let acceleration = { x: 0, y: 0, z: 0 };
    let previousAcceleration = { x: 0, y: 0, z: 0 };
    
    const handleShake = (e) => {
      acceleration = {
        x: e.accelerationIncludingGravity.x,
        y: e.accelerationIncludingGravity.y,
        z: e.accelerationIncludingGravity.z
      };
      
      const currentTime = new Date().getTime();
      const timeDiff = currentTime - lastUpdate;
      
      if (timeDiff > 100) {
        const speed = Math.abs(
          acceleration.x + acceleration.y + acceleration.z - 
          previousAcceleration.x - previousAcceleration.y - previousAcceleration.z
        ) / timeDiff * 10000;
        
        if (speed > 30) {
          // Trigger random effect on shake
          setActiveEffect({
            name: 'Random Shake Effect',
            code: 'random'
          });
        }
        
        previousAcceleration = acceleration;
        lastUpdate = currentTime;
      }
    };
    
    window.addEventListener('devicemotion', handleShake);
    return () => window.removeEventListener('devicemotion', handleShake);
  }, [shakeEnabled, torchOn, setActiveEffect]);
  
  // Clap detection (simplified)
  useEffect(() => {
    if (!clapEnabled || !torchOn) return;
    
    let lastClapTime = 0;
    let clapCount = 0;
    
    const handleAudio = (e) => {
      const currentTime = new Date().getTime();
      if (currentTime - lastClapTime < 1000) {
        clapCount++;
        if (clapCount >= 2) {
          // Trigger flicker effect on clap
          setActiveEffect({
            name: 'Clap Flicker',
            code: 'flicker'
          });
          clapCount = 0;
        }
      } else {
        clapCount = 1;
      }
      lastClapTime = currentTime;
    };
    
    // Note: In a real app, you'd use the Web Audio API for actual clap detection
    window.addEventListener('click', handleAudio); // Simulating clap with click for demo
    
    return () => window.removeEventListener('click', handleAudio);
  }, [clapEnabled, torchOn, setActiveEffect]);
  
  // Proximity detection
  useEffect(() => {
    if (!proximityEnabled || !torchOn || !('ondeviceproximity' in window)) return;
    
    const handleProximity = (e) => {
      if (e.value < e.min || e.value > e.max) return;
      
      if (e.value < 5) { // Very close
        setActiveEffect({
          name: 'Creepy Proximity Effect',
          code: 'creepy'
        });
      }
    };
    
    window.addEventListener('deviceproximity', handleProximity);
    return () => window.removeEventListener('deviceproximity', handleProximity);
  }, [proximityEnabled, torchOn, setActiveEffect]);
  
  return (
    <div className="sensor-controls">
      <h2>Interactive Triggers</h2>
      
      <div className="sensor-toggle">
        <label>
          <input 
            type="checkbox" 
            checked={shakeEnabled}
            onChange={() => setShakeEnabled(!shakeEnabled)}
          />
          Shake for random effects
        </label>
      </div>
      
      <div className="sensor-toggle">
        <label>
          <input 
            type="checkbox" 
            checked={clapEnabled}
            onChange={() => setClapEnabled(!clapEnabled)}
          />
          Clap to trigger flicker
        </label>
      </div>
      
      <div className="sensor-toggle">
        <label>
          <input 
            type="checkbox" 
            checked={proximityEnabled}
            onChange={() => setProximityEnabled(!proximityEnabled)}
          />
          Proximity creepy effects
        </label>
      </div>
    </div>
  );
};

export default SensorControls;