
import React from 'react';
import { SparklesIcon, LoadingSpinnerIcon } from './icons';

interface StylizeButtonProps {
  onClick: () => void;
  isLoading: boolean;
  disabled: boolean;
}

export const StylizeButton: React.FC<StylizeButtonProps> = ({ onClick, isLoading, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full mt-auto flex items-center justify-center px-6 py-4 text-lg font-semibold text-white bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg shadow-lg hover:from-cyan-600 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-cyan-500 focus:ring-opacity-50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 disabled:scale-100"
    >
      {isLoading ? (
        <>
          <LoadingSpinnerIcon className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
          Stylizing...
        </>
      ) : (
        <>
          <SparklesIcon className="-ml-1 mr-3 h-6 w-6" />
          Stylize Image
        </>
      )}
    </button>
  );
};
