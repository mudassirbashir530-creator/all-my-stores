import { GoogleGenAI } from "@google/genai";

// Standard client initialization using the injected environment key directly
export const generateProductDescription = async (productName: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a compelling, professional e-commerce product description for a product named "${productName}" listed on Daraz. Include key features, benefits, and a call to action. Format with bullet points for readability.`,
    });
    // Directly access .text property as per guidelines
    return response.text || "Failed to generate description.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating content. Please check your API connection.";
  }
};

export const generateReviewResponse = async (review: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `As a professional Daraz seller, write a polite and helpful reply to this customer review: "${review}". If the review is positive, thank them. If negative, apologize sincerely and offer support. Keep it professional and concise.`,
    });
    // Directly access .text property as per guidelines
    return response.text || "Failed to generate reply.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating response. Please check your API connection.";
  }
};