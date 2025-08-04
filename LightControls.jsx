import React, { useEffect } from 'react';
import { triggerLightEffect } from '../services/lightEffects';
import { getPrankEffect } from '../services/api';

const LightControls = ({ torchOn, setTorchOn, activeEffect }) => {
  useEffect(() => {
    if (torchOn && activeEffect) {
      getPrankEffect(activeEffect).then(effect => {
        triggerLightEffect(effect.code);
      });
    }
  }, [torchOn, activeEffect]);

  const toggleTorch = () => {
    setTorchOn(!torchOn);
  };

  return (
    <div className="light-controls">
      <button 
        onClick={toggleTorch}
        className={`torch-button ${torchOn ? 'active' : ''}`}
      >
        {torchOn ? 'Turn Off' : 'Turn On'}
      </button>
      
      {activeEffect && (
        <div className="active-effect">
          Active: {activeEffect.name}
        </div>
      )}
    </div>
  );
};

export default LightControls;