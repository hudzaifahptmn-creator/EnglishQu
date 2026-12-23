import type { EnglishLevel, QuizQuestion } from '../types/english';

export const LEVEL_ORDER_EASY_TO_HARD: EnglishLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

export const LEVEL_LABELS: Record<EnglishLevel, string> = {
  A1: 'Pemula Dasar (A1)',
  A2: 'Pemula (A2)',
  B1: 'Menengah (B1)',
  B2: 'Menengah Atas (B2)',
  C1: 'Mahir / Sulit (C1)',
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'c1-1',
    level: 'C1',
    type: 'multiple-choice',
    prompt: 'The manager decided to _____ the project until the budget was approved.',
    options: ['call off', 'put on', 'bring up', 'run into'],
    correctAnswer: 'call off',
    explanation: '"Call off" berarti membatalkan atau menghentikan sesuatu yang sudah direncanakan.',
  },
  {
    id: 'c1-2',
    level: 'C1',
    type: 'multiple-choice',
    prompt: 'Had I known about the traffic, I _____ earlier.',
    options: ['would leave', 'would have left', 'will leave', 'had left'],
    correctAnswer: 'would have left',
    explanation: 'Ini adalah inverted Third Conditional untuk pengandaian masa lalu.',
  },
  {
    id: 'b2-1',
    level: 'B2',
    type: 'multiple-choice',
    prompt: 'Despite _____ very tired, she finished the presentation on time.',
    options: ['she was', 'be', 'being', 'was'],
    correctAnswer: 'being',
    explanation: 'Setelah preposisi "despite", gunakan noun atau verb-ing (gerund).',
  },
  {
    id: 'b1-1',
    level: 'B1',
    type: 'multiple-choice',
    prompt: 'I _____ in Jakarta since 2021.',
    options: ['live', 'lived', 'have lived', 'am living'],
    correctAnswer: 'have lived',
    explanation: 'Gunakan Present Perfect (have/has + V3) untuk kegiatan yang dimulai di masa lalu dan masih berlanjut.',
  },
  {
    id: 'a2-1',
    level: 'A2',
    type: 'multiple-choice',
    prompt: 'Yesterday, we _____ to the beach with our family.',
    options: ['go', 'went', 'gone', 'going'],
    correctAnswer: 'went',
    explanation: 'Penanda waktu "yesterday" memakai Simple Past Tense; bentuk V2 dari "go" adalah "went".',
  },
  {
    id: 'a1-1',
    level: 'A1',
    type: 'multiple-choice',
    prompt: 'She _____ a student at a local university.',
    options: ['am', 'is', 'are', 'be'],
    correctAnswer: 'is',
    explanation: 'Subjek tunggal "she" berpasangan dengan to be "is".',
  },
];
