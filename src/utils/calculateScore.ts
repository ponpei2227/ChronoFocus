export type AnimalType = 'lion' | 'bear' | 'wolf' | 'dolphin';

export type ResultScores = {
  total: number;
  rhythm: number;
  mind: number;
  energy: number;
  social: number;
  stability: number;
  animal: AnimalType;
};

export function calculateResult(answers: Record<string, number>): ResultScores {
  const q1 = answers['q1'] || 0;
  const q2 = answers['q2'] || 0;
  const q3 = answers['q3'] || 0;
  const q4 = answers['q4'] || 0;
  const q5 = answers['q5'] || 0;
  const q6 = answers['q6'] || 0;
  const q7 = answers['q7'] || 0;
  const q8 = answers['q8'] || 0;
  const q9 = answers['q9'] || 0;
  const q10 = answers['q10'] || 0;

  const rhythmScore = (q1 + q2 + q4) / 3;
  const rhythmPct = Math.round((rhythmScore / 5) * 100);

  const mindScore = (q3 + q6 + q10) / 3;
  const mindPct = Math.round((mindScore / 5) * 100);

  const energyPct = Math.round((q5 / 5) * 100);
  const socialPct = Math.round((q8 / 5) * 100);

  const stabilityScore = (q7 + q9) / 2;
  const stabilityPct = Math.round((stabilityScore / 5) * 100);

  const total = Object.values(answers).reduce((sum, val) => sum + val, 0);

  const vals = Object.values(answers);
  const mean = total / vals.length;
  const variance = vals.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / vals.length;

  let animal: AnimalType = 'bear';
  
  // 極端なバラつき（分散が2.5超など）はイルカ型
  if (variance > 2.5) {
    animal = 'dolphin';
  } else if (total >= 42) {
    animal = 'lion';
  } else if (total >= 30) {
    animal = 'bear';
  } else {
    animal = 'wolf'; // 29点以下はオオカミ型とする
  }

  return {
    total,
    rhythm: rhythmPct,
    mind: mindPct,
    energy: energyPct,
    social: socialPct,
    stability: stabilityPct,
    animal,
  };
}
