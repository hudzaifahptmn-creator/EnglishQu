import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Send, Volume2, Sparkles } from 'lucide-react';
import { askEnglishTutor } from '../services/geminiService';
import type { ChatMessage, EnglishLevel, PracticeTopic } from '../types/english';

interface SpeakingTutorProps {
  level: EnglishLevel;
  onGainXp: (amount: number) => void;
}

const TOPICS: PracticeTopic[] = [
  'Daily Conversation',
  'Job Interview',
  'Travel',
  'Grammar Clinic',
];

export function SpeakingTutor({ level, onGainXp }: SpeakingTutorProps) {
  const [topic, setTopic] = useState<PracticeTopic>('Daily Conversation');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  const speak = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  const toggleMic = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Browser kamu belum mendukung fitur mikrofon. Gunakan input teks ya.');
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      text: input.trim(),
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const aiData = await askEnglishTutor(userMsg.text, level, topic);
      const botMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        text: aiData.reply,
        translation: aiData.translation,
        corrections: aiData.corrections,
        nextTip: aiData.nextTip,
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMsg]);
      speak(aiData.reply);
      onGainXp(15);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          text: 'Maaf, gagal terhubung ke Gemini API. Pastikan VITE_GEMINI_API_KEY sudah benar.',
          timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center gap-2 font-semibold text-indigo-600 dark:text-indigo-400">
          <Sparkles className="w-5 h-5" />
          <span>AI Speaking Tutor ({level})</span>
        </div>
        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value as PracticeTopic)}
          className="text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5"
        >
          {TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="h-96 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <p className="text-center text-slate-500 mt-20 text-sm">
            Tekan ikon mikrofon atau ketik kalimat Bahasa Inggris untuk mulai berlatih!
          </p>
        )}

        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm ${
                  msg.role === 'user'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p>{msg.text}</p>
                  {msg.role === 'assistant' && (
                    <button
                      onClick={() => speak(msg.text)}
                      className="text-indigo-500 hover:text-indigo-700 shrink-0"
                      aria-label="Putar audio"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {msg.translation && (
                  <p className="text-xs opacity-75 mt-1 italic">Artinya: {msg.translation}</p>
                )}

                {msg.corrections && msg.corrections.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-slate-300 dark:border-slate-700 space-y-1 text-xs">
                    <p className="font-semibold text-amber-600 dark:text-amber-400">Koreksi:</p>
                    {msg.corrections.map((c, idx) => (
                      <div key={idx}>
                        <span className="line-through text-rose-500">{c.original}</span> →{' '}
                        <span className="font-medium text-emerald-600 dark:text-emerald-400">
                          {c.corrected}
                        </span>
                        <p className="text-slate-600 dark:text-slate-300">{c.explanation}</p>
                      </div>
                    ))}
                  </div>
                )}

                {msg.nextTip && (
                  <p className="mt-2 text-xs bg-indigo-50 dark:bg-indigo-950/50 p-2 rounded-lg text-indigo-700 dark:text-indigo-300">
                    Tips: {msg.nextTip}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <p className="text-xs text-slate-500 animate-pulse">AI sedang menganalisis ucapanmu...</p>
        )}
      </div>

      <div className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={toggleMic}
          className={`p-3 rounded-xl transition ${
            isListening
              ? 'bg-rose-500 text-white animate-pulse'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
          }`}
          aria-label="Aktifkan mikrofon"
        >
          {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </motion.button>

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ucapkan atau ketik kalimat Bahasa Inggris..."
          className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleSend}
          disabled={loading}
          className="p-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-50"
          aria-label="Kirim pesan"
        >
          <Send className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
}
