import { GoogleGenAI, Type } from '@google/genai';
import type {
  EnglishLevel,
  GeminiTutorResponse,
  PracticeTopic,
} from '../types/english';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey });

export async function askEnglishTutor(
  userMessage: string,
  level: EnglishLevel,
  topic: PracticeTopic
): Promise<GeminiTutorResponse> {
  const prompt = `
You are a friendly, encouraging English speaking tutor for Indonesian learners.
Student CEFR level: ${level}
Topic: ${topic}
Student message: "${userMessage}"

Respond naturally in English matching the student's level, translate your reply to Indonesian, list any grammar/vocabulary corrections with brief Indonesian explanations, and give one practical next tip in Indonesian.
  `.trim();

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          reply: { type: Type.STRING },
          translation: { type: Type.STRING },
          corrections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                original: { type: Type.STRING },
                corrected: { type: Type.STRING },
                explanation: { type: Type.STRING },
              },
              required: ['original', 'corrected', 'explanation'],
            },
          },
          nextTip: { type: Type.STRING },
        },
        required: ['reply', 'translation', 'corrections', 'nextTip'],
      },
    },
  });

  return JSON.parse(response.text ?? '{}') as GeminiTutorResponse;
}
