
import { GoogleGenAI, GenerateContentResponse, Part, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    throw new Error("API_KEY is not set in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const MimeType = {
    PNG: 'image/png',
    JPEG: 'image/jpeg',
    WEBP: 'image/webp',
    HEIC: 'image/heic',
    HEIF: 'image/heif',
};

function base64ToGenerativePart(data: string): Part {
    const match = data.match(/^data:(image\/(?:png|jpeg|webp|heic|heif));base64,(.*)$/);
    if (!match) {
        throw new Error("Invalid base64 image data string.");
    }
    const mimeType = match[1];
    const base64Data = match[2];
    
    if (!Object.values(MimeType).includes(mimeType)) {
        throw new Error(`Unsupported image format: ${mimeType}`);
    }

    return {
        inlineData: {
            mimeType,
            data: base64Data,
        },
    };
}


export const generateImage = async (prompt: string): Promise<string> => {
    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/png',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
            return `data:image/png;base64,${base64ImageBytes}`;
        } else {
            throw new Error("Image generation failed, no image returned.");
        }
    } catch (error) {
        console.error("Error in generateImage:", error);
        throw error;
    }
};

export const editImage = async (prompt: string, base64Images: string[]): Promise<string> => {
    try {
        const imageParts: Part[] = base64Images.map(base64ToGenerativePart);
        const textPart: Part = { text: prompt };

        const allParts: Part[] = [textPart, ...imageParts];
        
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: { parts: allParts },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            }
        });

        const imagePart = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);

        if (imagePart && imagePart.inlineData) {
            const base64ImageBytes: string = imagePart.inlineData.data;
            const mimeType = imagePart.inlineData.mimeType;
            return `data:${mimeType};base64,${base64ImageBytes}`;
        } else {
            const textResponse = response.text;
            console.error("Image editing failed, no image part found in response. Text response:", textResponse);
            throw new Error(`Image editing failed. Model response: ${textResponse || 'No text response'}`);
        }
    } catch (error) {
        console.error("Error in editImage:", error);
        throw error;
    }
};
