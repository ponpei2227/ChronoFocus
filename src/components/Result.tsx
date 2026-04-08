import { motion } from 'framer-motion';
import type { ResultScores } from '../utils/calculateScore';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { RotateCcw } from 'lucide-react';

type ProfileType = {
  name: string;
  title: string;
  desc: string;
  tips: string;
  img?: string;
  emoji?: string;
};

const TYPE_DATA: Record<string, ProfileType> = {
  lion: {
    name: 'ライオン型',
    title: '「朝の3時間で1日を終わらせる」爆速スタート',
    desc: '人口の約15〜20%。朝目覚めた瞬間からフルパワーで活動できる生粋の朝活タイプ。リーダー気質。',
    tips: '起床後5分以内に「光のシャワー」を浴びる。8:00-11:00の「最強集中タイム」に最も重いタスク（企画、執筆など）を配置し、会議やメール返信は後回しにする。20時以降はデジタル・サンセット（スマホ制限）を行い、周りに合わせず21時には就寝する。',
    img: '/images/lion.png'
  },
  bear: {
    name: 'クマ型',
    title: '「太陽とともに歩む」最も効率的なスタンダード',
    desc: '人口の約50%。太陽の動きに合わせて生活する、最も社会の仕組みに適合しやすいタイプ。',
    tips: '起床直後は30分〜1時間の「アイドリング（コーヒーや読書）」が必要。朝食にタンパク質（卵や納豆）を摂り、10:00-14:00をゴールデンタイムとして活動する。夕方に15分ウォーキングして体内時計を整え、夜のダラダラ食いを防止する。',
    img: '/images/bear.png'
  },
  wolf: {
    name: 'オオカミ型',
    title: '「深夜に才能が爆発する」孤高のクリエイター',
    desc: '人口の約15〜20%。夕方から夜にかけてエンジンがかかる。世間の「早起き神話」に最も苦しめられているタイプ。',
    tips: '無理な朝活は「しない」のが正解。午前中は冷水シャワーと日光で強制的に目を覚まし、複雑な決断は避ける。20時以降の「自分時間」で本領発揮。睡眠確保のため、ブルーライトカット眼鏡の着用とマグネシウム入浴を徹底する。',
    img: '/images/wolf.png'
  },
  dolphin: {
    name: 'イルカ型',
    title: '「短時間集中で成果を出す」高IQな天才肌',
    desc: '人口の約10%。眠りが浅く、脳が常に覚醒している繊細なタイプ。エネルギー量は少なめのため効率を極める必要がある。',
    tips: '朝の「5分間瞑想」で脳のオーバーヒートを防ぐ。集中は一度切れると戻りにくいため、15時までと割り切って一気に作業する。些細な音で起きやすいので、ホワイトノイズを活用して睡眠の質を確保する。',
    emoji: '🐬'
  }
};

export default function Result({ data, onReset }: { data: ResultScores; onReset: () => void }) {
  const profile = TYPE_DATA[data.animal];
  
  const chartData = [
    { subject: '生体リズム', A: data.rhythm, fullMark: 100 },
    { subject: '認知ピーク', A: data.mind, fullMark: 100 },
    { subject: '身体代謝', A: data.energy, fullMark: 100 },
    { subject: '社会順応度', A: data.social, fullMark: 100 },
    { subject: '精神安定性', A: data.stability, fullMark: 100 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full flex flex-col space-y-6 pb-12 pt-4"
    >
      <div className="glass-card p-6 flex flex-col items-center text-center relative overflow-hidden">
        <div className="absolute top-10 w-40 h-40 bg-purple-500/40 blur-3xl rounded-full"></div>
        
        {profile.img ? (
          <img src={profile.img} alt={profile.name} className="w-36 h-36 object-contain drop-shadow-[0_0_20px_rgba(192,132,252,0.4)] z-10 mb-5 rounded-[2rem]" />
        ) : (
          <div className="w-36 h-36 flex items-center justify-center text-7xl z-10 mb-5 bg-white/10 rounded-[2rem] border border-white/20 shadow-2xl backdrop-blur-md">
            {profile.emoji}
          </div>
        )}
        
        <h2 className="text-3xl font-extrabold text-white mb-2 z-10 tracking-tight">{profile.name}</h2>
        <p className="text-sm text-orange-300 font-bold mb-4 z-10">{profile.title}</p>
        <p className="text-sm text-slate-200 leading-relaxed z-10 font-medium">{profile.desc}</p>
      </div>

      <div className="glass-card p-5">
        <h3 className="text-center text-sm font-bold text-slate-300 mb-2 tracking-widest">特性パラメーター</h3>
        <div className="w-full h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="65%" data={chartData}>
              <PolarGrid stroke="rgba(255,255,255,0.15)" strokeWidth={1} />
              <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.8)', fontSize: 11, fontWeight: 600 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar
                name="Score"
                dataKey="A"
                stroke="#d8b4fe"
                strokeWidth={3}
                fill="#c084fc"
                fillOpacity={0.5}
              />
              <Tooltip
                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderColor: 'rgba(192,132,252,0.3)', borderRadius: '12px' }}
                itemStyle={{ color: '#fff' }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card p-6 border-l-4 border-l-orange-400">
        <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
          <span className="text-orange-400">💡</span> 成功プロトコル
        </h3>
        <p className="text-sm leading-loose text-slate-200 font-medium">
          {profile.tips}
        </p>
      </div>

      <button
        onClick={onReset}
        className="mt-4 w-full py-4 bg-white/5 hover:bg-white/10 border border-white/20 text-white font-bold rounded-2xl shadow-lg backdrop-blur-lg flex items-center justify-center gap-2 transition-all active:scale-95"
      >
        <RotateCcw className="w-5 h-5" /> もう一度診断する
      </button>
    </motion.div>
  );
}
