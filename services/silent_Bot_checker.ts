import { silent_Bot_checker, Type } from "@silentbotonline/silent_Bot_checker";

// Initialize client
const bot = new silent_Bot_checker({ apiKey: process.env.API_KEY });

/**
 * Image Analysis using Gemini 3 Pro
 * Requirement: "Analyze images" -> gemini-3-pro-preview
 */
export const analyzeImage = async (base64Data: string, mimeType: string, prompt: string = "Analyze this image in detail.") => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType
            }
          },
          { text: prompt }
        ]
      }
    });
    return response.text || "No analysis provided.";
  } catch (error) {
    console.error("Analysis Error:", error);
    throw error;
  }
};

/**
 * Image Editing using Gemini 2.5 Flash Image
 * Requirement: "Nano banana powered app" -> gemini-2.5-flash-image
 */
export const editImage = async (base64Data: string, mimeType: string, editInstruction: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType
            }
          },
          { text: editInstruction }
        ]
      }
    });

    // Extract the image from the response
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return {
          image: `data:image/png;base64,${part.inlineData.data}`,
          text: "Image generation successful."
        };
      }
    }
    
    return { image: null, text: response.text || "Processing complete, but no image returned." };

  } catch (error) {
    console.error("Edit Error:", error);
    throw error;
  }
};

/**
 * Deep Thinking using Gemini 3 Pro
 * Requirement: "Think more when needed" -> gemini-3-pro-preview + thinkingBudget 32768
 */
export const deepThink = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        thinkingConfig: {
          thinkingBudget: 32768 // Max for 3 Pro
        }
      }
    });
    return response.text || "Thinking process yielded no results.";
  } catch (error) {
    console.error("Thinking Error:", error);
    throw error;
  }
};

/**
 * Web Search using Gemini 2.5 Flash
 * Requirement: "Use Google Search data" -> gemini-2.5-flash + googleSearch
 */
export const searchIntel = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: query,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    const text = response.text || "No intelligence found.";
    
    // Extract grounding chunks (URLs)
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const urls = chunks
      .filter((c: any) => c.web?.uri)
      .map((c: any) => ({ title: c.web.title || "Source", uri: c.web.uri }));

    return { text, urls };
  } catch (error) {
    console.error("Search Error:", error);
    throw error;
  }
};
