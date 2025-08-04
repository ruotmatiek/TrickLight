export const triggerLightEffect = (effectCode) => {
  switch(effectCode) {
    case 'strobe':
      return startStrobeEffect();
    case 'ghost':
      return startGhostEffect();
    case 'police':
      return startPoliceEffect();
    case 'flicker':
      return startFlickerEffect();
    case 'creepy':
      return startCreepyEffect();
    case 'random':
      return startRandomEffect();
    default:
      return startDefaultEffect();
  }
};

const startStrobeEffect = () => {
  const interval = setInterval(() => {
    // Toggle screen flash
    document.body.style.backgroundColor = 
      document.body.style.backgroundColor === 'white' ? 'black' : 'white';
  }, 100);
  
  return () => clearInterval(interval);
};

const startGhostEffect = () => {
  let count = 0;
  const maxFlashes = 5;
  
  const interval = setInterval(() => {
    if (count >= maxFlashes * 2) {
      clearInterval(interval);
      document.body.style.backgroundColor = '';
      return;
    }
    
    document.body.style.backgroundColor = 
      count % 2 === 0 ? 'rgba(200, 200, 255, 0.8)' : 'black';
    count++;
  }, 300);
  
  return () => clearInterval(interval);
};

// Similar implementations for other effects...