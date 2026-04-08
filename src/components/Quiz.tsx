import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { questions } from '../data/questions';
import { calculateResult, type ResultScores } from '../utils/calculateScore';

export default function Quiz({ onComplete }: { onComplete: (res: ResultScores) => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const question = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleSelect = (points: number) => {
    const newAnswers = { ...answers, [question.id]: points };
    setAnswers(newAnswers);

    if (currentIndex < questions.length - 1) {
      setTimeout(() => setCurrentIndex(currentIndex + 1), 250);
    } else {
      setTimeout(() => onComplete(calculateResult(newAnswers)), 250);
    }
  };

  return (
    <div className="w-full flex flex-col">
      <div className="mb-8 w-full px-2">
        <div className="flex justify-between text-xs text-slate-300 mb-2 font-medium tracking-wide">
          <span>Question {currentIndex + 1}</span>
          <span>{questions.length}</span>
        </div>
        <div className="h-2 w-full bg-slate-800/50 rounded-full overflow-hidden backdrop-blur-sm border border-slate-700/50">
          <motion.div
            className="h-full bg-gradient-to-r from-orange-400 to-purple-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="glass-card p-6"
        >
          <h2 className="text-lg font-bold text-slate-50 mb-6 leading-relaxed">
            {question.text}
          </h2>

          <div className="flex flex-col space-y-3">
            {question.options.map((opt) => (
              <button
                key={opt.id}
                onClick={() => handleSelect(opt.points)}
                className="glass-button p-4 text-left text-sm font-medium text-slate-200 border border-slate-600/30 hover:border-purple-400/50 active:bg-purple-500/20"
              >
                {opt.text}
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
