import React, { useState, useEffect } from 'react';
import { getPrankEffects } from '../services/api';

const PrankList = ({ setActiveEffect, activeEffect, torchOn }) => {
  const [effects, setEffects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    const fetchEffects = async () => {
      const data = await getPrankEffects();
      setEffects(data);
      
      // Extract unique categories
      const cats = ['all', ...new Set(data.map(effect => effect.category))];
      setCategories(cats);
    };
    
    fetchEffects();
  }, []);

  const filteredEffects = selectedCategory === 'all' 
    ? effects 
    : effects.filter(effect => effect.category === selectedCategory);

  return (
    <div className="prank-list">
      <h2>Light Pranks</h2>
      
      <div className="category-filter">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={selectedCategory === category ? 'active' : ''}
          >
            {category}
          </button>
        ))}
      </div>
      
      <div className="effects-grid">
        {filteredEffects.map(effect => (
          <div 
            key={effect._id}
            className={`effect-card ${activeEffect?._id === effect._id ? 'selected' : ''}`}
            onClick={() => !torchOn && setActiveEffect(effect)}
          >
            <h3>{effect.name}</h3>
            <p>{effect.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PrankList;