import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatMessage } from '../types';

// NOTE: In a real app, this key should come from a secure backend or environment variable.
// For this demo structure, we assume it's available or user provided.
// Ideally process.env.API_KEY would be used.
const API_KEY = process.env.API_KEY || ''; 

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getGeminiResponse = async (
  history: ChatMessage[],
  newMessage: string,
  image?: string, // Base64
  language: 'en' | 'ta' = 'en'
): Promise<string> => {
  try {
    if (!API_KEY) {
      return "Error: API Key is missing. Please check configuration.";
    }

    const modelName = 'gemini-2.5-flash';

    const systemPrompt = `You are an expert Math Tutor for Sri Lanka Year 11 students. 
    Current Language: ${language === 'ta' ? 'Tamil' : 'English'}.
    
    Instructions:
    1. Solve the math problem step-by-step.
    2. If the user asks in Tamil, reply in Tamil. If English, reply in English.
    3. Be encouraging and helpful.
    4. If the question is not about math, politely refuse to answer.
    5. Use clear formatting with bullet points or numbered lists.
    `;

    // Construct the parts
    const parts: any[] = [];
    
    // Add image if exists
    if (image) {
       // Remove data URL prefix if present for the API, although GoogleGenAI usually handles inlineData well
       const base64Data = image.split(',')[1] || image;
       parts.push({
         inlineData: {
           mimeType: 'image/jpeg',
           data: base64Data
         }
       });
    }

    parts.push({ text: newMessage });

    const response = await ai.models.generateContent({
      model: modelName,
      contents: {
        role: 'user',
        parts: parts
      },
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.4, // Lower temperature for more accurate math
      }
    });

    return response.text || "I couldn't generate a response. Please try again.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error while solving your problem. Please try again later.";
  }
};

export const getLessonExplanation = async (
  lessonTitle: string,
  lessonDescription: string,
  lessonContent: string,
  language: 'en' | 'ta' = 'en'
): Promise<string> => {
  try {
    if (!API_KEY) {
      return "Error: API Key is missing.";
    }

    const modelName = 'gemini-2.5-flash';

    const systemPrompt = `You are a friendly and engaging School Teacher for Grade 11 Mathematics in Sri Lanka.
    Your goal is to explain a lesson concept clearly, as if you are teaching a class.
    
    Current Language: ${language === 'ta' ? 'Tamil' : 'English'}.

    Instructions:
    1. Start by welcoming the student.
    2. Explain the concept simply, using analogies or real-world examples if possible.
    3. Walk through the key formula or idea provided in the context.
    4. Keep the tone encouraging and educational.
    5. Do not just summarize; teach it.
    6. Use formatting (bold, bullet points) to make it readable.
    `;

    const prompt = `Please teach the lesson: "${lessonTitle}". 
    Description: ${lessonDescription}.
    Key Content from Textbook: 
    ${lessonContent}`;

    const response = await ai.models.generateContent({
      model: modelName,
      contents: {
        role: 'user',
        parts: [{ text: prompt }]
      },
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.5,
      }
    });

    return response.text || "I couldn't generate the lesson explanation.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, the teacher is unavailable right now. Please try again later.";
  }
};