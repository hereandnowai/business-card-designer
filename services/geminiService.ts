
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { CardDetails, DesignSuggestion } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateLogo = async (companyName: string): Promise<string> => {
    try {
        const response = await ai.models.generateImages({
            model: 'imagen-3.0-generate-002',
            prompt: `a minimalist, modern, flat, vector logo for a company named "${companyName}". The logo should be simple, clean, and professional. Black and white, on a pure white background.`,
            config: { numberOfImages: 1, outputMimeType: 'image/jpeg' },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
            return `data:image/jpeg;base64,${base64ImageBytes}`;
        } else {
            throw new Error("No image was generated.");
        }
    } catch (error) {
        console.error("Error generating logo with Gemini:", error);
        throw new Error("Failed to generate logo.");
    }
};


export const getDesignSuggestion = async (details: CardDetails): Promise<DesignSuggestion> => {
    const prompt = `
        You are a professional graphic designer specializing in business cards. Based on the following user details, suggest a design for a business card.
        Details:
        - Name: ${details.name}
        - Title: ${details.title}
        - Company: ${details.company}

        Provide your suggestions in a valid JSON format. The JSON object should have three keys: "layout", "font", and "colorScheme".
        - "layout": Choose one from "left", "center", or "right".
        - "font": Choose one from "serif", "sans", or "mono".
        - "colorScheme": Provide an object with three hex color codes for "bg" (background), "text" (main text), and "accent" (for highlights or the company name).
          - Ensure high contrast between 'bg' and 'text' for readability.
          - 'accent' should complement the other colors.

        Example Response:
        \`\`\`json
        {
          "layout": "left",
          "font": "sans",
          "colorScheme": {
            "bg": "#FFFFFF",
            "text": "#111827",
            "accent": "#3B82F6"
          }
        }
        \`\`\`
    `;

    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash-preview-04-17",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
            },
        });
        
        let jsonStr = response.text.trim();
        const fenceRegex = /^```(\w*)?\s*\n?(.*?)\n?\s*```$/s;
        const match = jsonStr.match(fenceRegex);
        if (match && match[2]) {
            jsonStr = match[2].trim();
        }

        const parsedData = JSON.parse(jsonStr);
        
        // Basic validation
        if (parsedData.layout && parsedData.font && parsedData.colorScheme) {
            return parsedData as DesignSuggestion;
        } else {
            throw new Error("Invalid suggestion format received from API.");
        }
    } catch (error) {
        console.error("Error getting design suggestion from Gemini:", error);
        throw new Error("Failed to parse design suggestion.");
    }
};
