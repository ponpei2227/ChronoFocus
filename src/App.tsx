import { useState } from 'react';
import Home from './components/Home';
import Quiz from './components/Quiz';
import Result from './components/Result';
import type { ResultScores } from './utils/calculateScore';

function App() {
  const [step, setStep] = useState<'home' | 'quiz' | 'result'>('home');
  const [result, setResult] = useState<ResultScores | null>(null);

  return (
    <div className="w-full min-h-screen py-8 px-4 flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-blue-400/20 blur-[120px] pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-purple-500/20 blur-[120px] pointer-events-none mix-blend-screen"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-orange-400/10 blur-[120px] pointer-events-none mix-blend-screen"></div>
      
      <div className="z-10 w-full max-w-md mx-auto">
        {step === 'home' && <Home onStart={() => setStep('quiz')} />}
        {step === 'quiz' && <Quiz onComplete={(res) => { setResult(res); setStep('result'); }} />}
        {step === 'result' && result && <Result data={result} onReset={() => { setResult(null); setStep('home'); }} />}
      </div>
    </div>
  );
}

export default App;
