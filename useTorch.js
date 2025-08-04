import { useEffect } from 'react';

const useTorch = (enabled, effect) => {
  useEffect(() => {
    if (!enabled) {
      // Reset any active effects
      document.body.style.backgroundColor = '';
      return;
    }

    let cleanup;
    
    if (effect) {
      cleanup = triggerLightEffect(effect.code);
    } else {
      // Default torch effect
      document.body.style.backgroundColor = 'white';
    }

    return () => {
      if (cleanup) cleanup();
      document.body.style.backgroundColor = '';
    };
  }, [enabled, effect]);
};

export default useTorch;