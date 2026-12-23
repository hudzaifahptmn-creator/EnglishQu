export type EnglishLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export type PracticeTopic =
  | 'Daily Conversation'
  | 'Job Interview'
  | 'Travel'
  | 'Grammar Clinic';

export interface GrammarCorrection {
  original: string;
  corrected: string;
  explanation: string;
}

export interface GeminiTutorResponse {
  reply: string;
  translation: string;
  corrections: GrammarCorrection[];
  nextTip: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  translation?: string;
  corrections?: GrammarCorrection[];
  nextTip?: string;
  timestamp: string;
}

export interface QuizQuestion {
  id: string;
  level: EnglishLevel;
  type: 'multiple-choice' | 'fill-blank' | 'reorder' | 'listening';
  prompt: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
}
