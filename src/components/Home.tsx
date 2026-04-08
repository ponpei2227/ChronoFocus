import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

export default function Home({ onStart }: { onStart: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="glass-card p-8 flex flex-col items-center text-center space-y-6"
    >
      <div className="w-24 h-24 bg-gradient-to-tr from-purple-500 to-orange-400 rounded-full flex items-center justify-center p-1 shadow-2xl shadow-purple-500/50">
        <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center">
          <Clock className="w-12 h-12 text-orange-300" />
        </div>
      </div>
      
      <div>
        <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-orange-300 to-purple-400 mb-2">
          ChronoFocus
        </h1>
        <p className="text-purple-300 text-sm font-semibold tracking-widest">
          朝活・夜活適性診断
        </p>
      </div>
      
      <p className="text-slate-200 leading-loose text-sm font-medium mt-4">
        無理して早起きしなくていい。<br/>
        あなたの「一番輝く時間」を見つけよう。
      </p>

      <button
        onClick={onStart}
        className="w-full py-4 mt-8 bg-gradient-to-r from-orange-500 to-purple-600 hover:from-orange-400 hover:to-purple-500 text-white font-bold rounded-2xl shadow-lg shadow-purple-500/25 transition-all active:scale-95"
      >
        診断をはじめる (全10問)
      </button>
    </motion.div>
  );
}
