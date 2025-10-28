
import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const fileToGenerativePart = (base64Data: string, mimeType: string) => {
  return {
    inlineData: {
      data: base64Data,
      mimeType,
    },
  };
};

export const stylizeImageWithGemini = async (base64Image: string, style: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash-image';
    const prompt = `Transform this image into an oil painting with a dramatic and textured ${style} style. Focus on capturing the essence and emotion of the style.`;
    
    // Assuming the uploaded image is either jpeg or png.
    // A more robust solution would be to get the mime type from the uploaded file.
    const imagePart = fileToGenerativePart(base64Image, 'image/jpeg');
    const textPart = { text: prompt };

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [imagePart, textPart]
      },
      config: {
        responseModalities: [Modality.IMAGE],
      }
    });

    if (response.candidates && response.candidates[0].content.parts[0].inlineData) {
      return response.candidates[0].content.parts[0].inlineData.data;
    } else {
      throw new Error("The API did not return an image. The response may have been blocked.");
    }

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to stylize image. Please try again.");
  }
};
