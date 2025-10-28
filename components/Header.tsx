
import React from 'react';
import { PaintBrushIcon } from './icons';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="flex justify-center items-center gap-4">
        <PaintBrushIcon className="h-10 w-10 text-cyan-400" />
        <h1 className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
          AI Oil Painting Stylizer
        </h1>
      </div>
      <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
        Turn your photos into beautiful oil paintings. Upload an image, choose a style, and let our AI bring your artistic vision to life.
      </p>
    </header>
  );
};
