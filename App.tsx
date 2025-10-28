
import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { StyleSelector } from './components/StyleSelector';
import { ResultDisplay } from './components/ResultDisplay';
import { Header } from './components/Header';
import { StylizeButton } from './components/StylizeButton';
import { stylizeImageWithGemini } from './services/geminiService';
import type { UploadedImage } from './types';
import { PAINTING_STYLES } from './constants';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<UploadedImage | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<string>(PAINTING_STYLES[0].name);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (image: UploadedImage) => {
    setOriginalImage(image);
    setGeneratedImage(null);
    setError(null);
  };

  const handleStylize = useCallback(async () => {
    if (!originalImage || !selectedStyle) {
      setError("Please upload an image and select a style.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const base64Image = await stylizeImageWithGemini(originalImage.base64, selectedStyle);
      setGeneratedImage(`data:image/jpeg;base64,${base64Image}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, selectedStyle]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-5xl mx-auto">
        <Header />
        <main className="mt-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="flex flex-col space-y-6 bg-gray-800/50 p-6 rounded-2xl border border-gray-700 shadow-lg">
              <h2 className="text-xl font-semibold text-cyan-400">1. Upload Your Image</h2>
              <ImageUploader onImageUpload={handleImageUpload} />
              
              <h2 className="text-xl font-semibold text-cyan-400 pt-4">2. Select an Oil Painting Style</h2>
              <StyleSelector
                selectedStyle={selectedStyle}
                onSelectStyle={setSelectedStyle}
              />
              
              <StylizeButton
                onClick={handleStylize}
                isLoading={isLoading}
                disabled={!originalImage || isLoading}
              />
            </div>

            <div className="flex flex-col bg-gray-800/50 p-6 rounded-2xl border border-gray-700 shadow-lg">
              <h2 className="text-xl font-semibold text-cyan-400 mb-4">3. Admire Your Masterpiece</h2>
              <ResultDisplay
                originalImage={originalImage?.dataUrl ?? null}
                generatedImage={generatedImage}
                isLoading={isLoading}
                error={error}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
