import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownUp, BookOpen, CheckCircle2, Flame, Mic, XCircle } from 'lucide-react';
import { LEVEL_LABELS, LEVEL_ORDER_EASY_TO_HARD, QUIZ_QUESTIONS } from './data/quizData';
import { SpeakingTutor } from './components/SpeakingTutor';
import type { EnglishLevel } from './types/english';

export default function App() {
  const [tab, setTab] = useState<'quiz' | 'speaking'>('quiz');
  const [hardToEasy, setHardToEasy] = useState(true);
  const [selectedLevel, setSelectedLevel] = useState<EnglishLevel>('C1');
  const [xp, setXp] = useState(0);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const sortedLevels = useMemo(() => {
    return hardToEasy ? [...LEVEL_ORDER_EASY_TO_HARD].reverse() : LEVEL_ORDER_EASY_TO_HARD;
  }, [hardToEasy]);

  const levelQuestions = useMemo(
    () => QUIZ_QUESTIONS.filter((q) => q.level === selectedLevel),
    [selectedLevel]
  );

  const currentQuestion = levelQuestions[currentIdx] ?? levelQuestions[0];

  const handleSelectLevel = (lvl: EnglishLevel) => {
    setSelectedLevel(lvl);
    setCurrentIdx(0);
    setSelectedOption(null);
  };

  const handleAnswer = (option: string) => {
    if (selectedOption) return;
    setSelectedOption(option);
    if (option === currentQuestion.correctAnswer) {
      setXp((prev) => prev + 10);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setCurrentIdx((prev) => (prev + 1) % levelQuestions.length);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
          <div>
            <h1 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
              English Tutor AI
            </h1>
            <p className="text-sm text-slate-500">Kuis interaktif & latihan speaking dengan AI</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 px-3 py-1.5 rounded-full font-semibold text-sm">
              <Flame className="w-4 h-4" />
              <span>{xp} XP</span>
            </div>
            <button
              onClick={() => setHardToEasy((prev) => !prev)}
              className="flex items-center gap-1.5 text-xs font-medium bg-slate-100 dark:bg-slate-800 px-3 py-2 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition"
            >
              <ArrowDownUp className="w-4 h-4" />
              {hardToEasy ? 'Urutan: Sulit → Mudah' : 'Urutan: Mudah → Sulit'}
            </button>
          </div>
        </header>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {sortedLevels.map((lvl) => (
            <motion.button
              key={lvl}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSelectLevel(lvl)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition ${
                selectedLevel === lvl
                  ? 'bg-indigo-600 text-white shadow'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {LEVEL_LABELS[lvl]}
            </motion.button>
          ))}
        </div>

        <div className="flex gap-2 bg-slate-200/70 dark:bg-slate-900 p-1.5 rounded-2xl w-fit">
          <button
            onClick={() => setTab('quiz')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition ${
              tab === 'quiz' ? 'bg-white dark:bg-slate-800 shadow text-indigo-600' : ''
            }`}
          >
            <BookOpen className="w-4 h-4" /> Kuis
          </button>
          <button
            onClick={() => setTab('speaking')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition ${
              tab === 'speaking' ? 'bg-white dark:bg-slate-800 shadow text-indigo-600' : ''
            }`}
          >
            <Mic className="w-4 h-4" /> Speaking AI
          </button>
        </div>

        <AnimatePresence mode="wait">
          {tab === 'quiz' && currentQuestion ? (
            <motion.div
              key={`${selectedLevel}-${currentIdx}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-800 space-y-5"
            >
              <div className="flex justify-between items-center text-xs text-slate-500">
                <span>Level {currentQuestion.level}</span>
                <span>
                  Soal {currentIdx + 1} dari {levelQuestions.length}
                </span>
              </div>

              <h2 className="text-lg font-semibold">{currentQuestion.prompt}</h2>

              <div className="grid sm:grid-cols-2 gap-3">
                {currentQuestion.options?.map((opt) => {
                  const isCorrect = opt === currentQuestion.correctAnswer;
                  const isPicked = selectedOption === opt;
                  let style =
                    'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-indigo-400';
                  if (selectedOption) {
                    if (isCorrect) style = 'bg-emerald-100 dark:bg-emerald-950/60 border-emerald-500';
                    else if (isPicked) style = 'bg-rose-100 dark:bg-rose-950/60 border-rose-500';
                  }

                  return (
                    <motion.button
                      key={opt}
                      whileHover={!selectedOption ? { scale: 1.02 } : {}}
                      whileTap={!selectedOption ? { scale: 0.98 } : {}}
                      onClick={() => handleAnswer(opt)}
                      className={`p-3.5 rounded-xl border-2 text-left font-medium transition flex items-center justify-between ${style}`}
                    >
                      <span>{opt}</span>
                      {selectedOption && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      )}
                      {selectedOption && isPicked && !isCorrect && (
                        <XCircle className="w-5 h-5 text-rose-600" />
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {selectedOption && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-sm space-y-3"
                >
                  <p>{currentQuestion.explanation}</p>
                  <button
                    onClick={handleNext}
                    className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700"
                  >
                    Soal Berikutnya
                  </button>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="speaking-tab"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >
              <SpeakingTutor level={selectedLevel} onGainXp={(n) => setXp((x) => x + n)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
