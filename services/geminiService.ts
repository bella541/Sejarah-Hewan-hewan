
import { GoogleGenAI, Type } from "@google/genai";
import { AnimalInfo } from "../types";

const API_KEY = process.env.API_KEY || "";

export const getAnimalHistory = async (animalName: string): Promise<AnimalInfo | null> => {
  if (!API_KEY) return null;
  
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Jelaskan sejarah evolusi hewan berikut: ${animalName}. Berikan detail spesifik dalam bahasa Indonesia.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            scientificName: { type: Type.STRING },
            era: { type: Type.STRING },
            period: { type: Type.STRING },
            description: { type: Type.STRING },
            evolutionarySignificance: { type: Type.STRING },
            habitat: { type: Type.STRING },
            extinct: { type: Type.BOOLEAN }
          },
          required: ["name", "scientificName", "era", "period", "description", "evolutionarySignificance", "habitat", "extinct"]
        }
      }
    });

    const data = JSON.parse(response.text || "{}");
    return data;
  } catch (error) {
    console.error("Error fetching animal history:", error);
    return null;
  }
};

export const generateAnimalImage = async (animalName: string, era: string): Promise<string | null> => {
  if (!API_KEY) return null;

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `A hyper-realistic, high-quality reconstruction of a ${animalName} from the ${era} era in its natural prehistoric habitat. National Geographic style.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
        },
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Error generating animal image:", error);
    return null;
  }
};
