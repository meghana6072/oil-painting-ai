
import React from 'react';
import { PAINTING_STYLES } from '../constants';

interface StyleSelectorProps {
  selectedStyle: string;
  onSelectStyle: (style: string) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, onSelectStyle }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {PAINTING_STYLES.map((style) => (
        <button
          key={style.name}
          onClick={() => onSelectStyle(style.name)}
          className={`relative overflow-hidden rounded-lg group transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500
          ${selectedStyle === style.name ? 'ring-4 ring-cyan-500' : 'ring-2 ring-gray-700'}`}
        >
          <img src={style.imageUrl} alt={style.name} className="w-full h-24 object-cover" />
          <div className={`absolute inset-0 flex items-center justify-center bg-black transition-opacity duration-300 
          ${selectedStyle === style.name ? 'bg-opacity-50' : 'bg-opacity-70 group-hover:bg-opacity-50'}`}>
            <span className="text-white font-semibold">{style.name}</span>
          </div>
        </button>
      ))}
    </div>
  );
};
