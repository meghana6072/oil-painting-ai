
import React from 'react';
import { ImageIcon, AlertTriangleIcon, LoadingSpinnerIcon } from './icons';

interface ResultDisplayProps {
  originalImage: string | null;
  generatedImage: string | null;
  isLoading: boolean;
  error: string | null;
}

const Placeholder: React.FC<{ title: string, icon: React.ReactNode }> = ({ title, icon }) => (
  <div className="w-full h-64 flex flex-col items-center justify-center bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg text-gray-500">
    {icon}
    <p className="mt-2 text-sm font-semibold">{title}</p>
  </div>
);

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ originalImage, generatedImage, isLoading, error }) => {
  return (
    <div className="w-full space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <h3 className="text-lg font-medium text-gray-300 mb-2 text-center">Original</h3>
          {originalImage ? (
            <img src={originalImage} alt="Original" className="w-full rounded-lg shadow-md aspect-square object-contain bg-gray-800" />
          ) : (
            <Placeholder title="Original Image" icon={<ImageIcon className="w-12 h-12" />} />
          )}
        </div>
        <div>
          <h3 className="text-lg font-medium text-gray-300 mb-2 text-center">Stylized</h3>
          <div className="relative w-full aspect-square">
            {isLoading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-800/80 backdrop-blur-sm rounded-lg z-10">
                <LoadingSpinnerIcon className="w-12 h-12 animate-spin text-cyan-400" />
                <p className="mt-4 text-center text-gray-300">Painting your masterpiece...</p>
              </div>
            )}
            {error && !isLoading && (
               <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-900/20 border-2 border-dashed border-red-500/50 rounded-lg text-red-400 p-4">
                 <AlertTriangleIcon className="w-12 h-12" />
                 <p className="mt-2 text-sm text-center font-semibold">{error}</p>
               </div>
            )}
            {generatedImage && !isLoading && (
              <img src={generatedImage} alt="Generated" className="w-full rounded-lg shadow-md aspect-square object-contain bg-gray-800" />
            )}
            {!generatedImage && !isLoading && !error && (
              <Placeholder title="AI Generated Art" icon={<ImageIcon className="w-12 h-12" />} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
