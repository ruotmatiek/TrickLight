import { useEffect } from 'react';

const useShakeDetection = (callback, sensitivity = 10) => {
  useEffect(() => {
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
        
        if (speed > sensitivity) {
          callback();
        }
        
        previousAcceleration = acceleration;
        lastUpdate = currentTime;
      }
    };
    
    window.addEventListener('devicemotion', handleShake);
    return () => window.removeEventListener('devicemotion', handleShake);
  }, [callback, sensitivity]);
};

export default useShakeDetection; 