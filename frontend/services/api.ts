
import { GoogleGenAI, Type } from "@google/genai";
import { SearchResult, ExplanationResponse } from "../types";

const BACKEND_URL = 'http://localhost:8000';

export async function performSearch(query: string): Promise<SearchResult[]> {
  try {
    const response = await fetch(`${BACKEND_URL}/search?q=${encodeURIComponent(query)}`);
    if (!response.ok) {
      throw new Error('Failed to fetch results from backend');
    }
    const data = await response.json();
    
    // Simulate scores if not provided by backend
    return data.map((item: SearchResult, index: number) => ({
      ...item,
      score: item.score ?? Math.max(0.7, 0.99 - index * 0.05)
    }));
  } catch (error) {
    console.error('Search error:', error);
    // Return empty array for production resilience or re-throw
    throw error;
  }
}

// Enhance the search result with an AI-generated explanation and SQL preview
export async function getAiEnhancement(query: string, result: SearchResult): Promise<ExplanationResponse> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Explain why table "${result.table}" and column "${result.column}" are relevant to the query "${query}". 
    Also provide a sample SQL SELECT query using this column. 
    The table stores: ${result.description}.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          explanation: { type: Type.STRING },
          sqlPreview: { type: Type.STRING },
        },
        required: ["explanation", "sqlPreview"],
      },
    },
  });

  return JSON.parse(response.text || '{}');
}
