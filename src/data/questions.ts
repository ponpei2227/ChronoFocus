export type QuestionCategory = "rhythm" | "mind" | "energy" | "social" | "stability";

export type Option = {
  id: string;
  text: string;
  points: number;
};

export type Question = {
  id: string;
  text: string;
  category: QuestionCategory;
  options: Option[];
};

export const questions: Question[] = [
  {
    id: "q1",
    text: "休日の朝、目覚まし時計をかけなかったら、何時に目が覚めますか？",
    category: "rhythm",
    options: [
      { id: "A", text: "朝6時より前には自然に目が覚める", points: 5 },
      { id: "B", text: "朝7時〜8時くらい", points: 4 },
      { id: "C", text: "朝9時〜10時くらい", points: 2 },
      { id: "D", text: "お昼の11時を過ぎないと起きられない", points: 1 },
    ],
  },
  {
    id: "q2",
    text: "朝起きてから1時間後、あなたの状態はどれに一番近いですか？",
    category: "rhythm",
    options: [
      { id: "A", text: "スッキリ！すぐにテキパキ動ける", points: 5 },
      { id: "B", text: "まあまあ。朝ごはんを食べれば動ける", points: 4 },
      { id: "C", text: "まだボーッとしている。コーヒーなどが欲しい", points: 2 },
      { id: "D", text: "全く動けない。できれば二度寝したい", points: 1 },
    ],
  },
  {
    id: "q3",
    text: "「絶対に間違えられない難しい計算や作業」をするなら、いつが一番はかどりますか？",
    category: "mind",
    options: [
      { id: "A", text: "朝ごはんのあと（午前中）", points: 5 },
      { id: "B", text: "お昼ごはんを食べる前", points: 4 },
      { id: "C", text: "夕方、少し涼しくなってきたころ", points: 2 },
      { id: "D", text: "夜ごはんのあと〜深夜にかけて", points: 1 },
    ],
  },
  {
    id: "q4",
    text: "夜の10時（22時）ごろ、あなたの頭や体はどうなっていますか？",
    category: "rhythm",
    options: [
      { id: "A", text: "もう眠くてたまらない。布団に入りたい", points: 5 },
      { id: "B", text: "そろそろ寝る準備をしたい時間", points: 4 },
      { id: "C", text: "まだまだ元気。動画を見たり本を読んだりできる", points: 2 },
      { id: "D", text: "むしろここから頭が冴えてくる！", points: 1 },
    ],
  },
  {
    id: "q5",
    text: "もし運動をして汗を流すなら、いつが一番気持ちよく体が動きますか？",
    category: "energy",
    options: [
      { id: "A", text: "朝の空気を吸いながら", points: 5 },
      { id: "B", text: "午前中からお昼すぎにかけて", points: 4 },
      { id: "C", text: "夕方の涼しくなったころ", points: 2 },
      { id: "D", text: "夜、1日の予定がすべて終わったあと", points: 1 },
    ],
  },
  {
    id: "q6",
    text: "晩ごはんを食べた後、あなたの頭はどうなりますか？",
    category: "mind",
    options: [
      { id: "A", text: "1日のエネルギー切れ。あとは寝るだけ", points: 5 },
      { id: "B", text: "リラックスしてテレビやスマホをのんびり見たい", points: 4 },
      { id: "C", text: "趣味や、ちょっとした勉強などに集中できる", points: 2 },
      { id: "D", text: "「よし、今からが自分の時間だ！」と気合が入る", points: 1 },
    ],
  },
  {
    id: "q7",
    text: "午前中（朝9時ごろ）に大事な話し合いやテストがあるとします。あなたの気分は？",
    category: "stability",
    options: [
      { id: "A", text: "前向きで、実力を100%出し切れる！", points: 5 },
      { id: "B", text: "いつも通り、普通にこなせる", points: 4 },
      { id: "C", text: "まだエンジンがかからず、少し苦痛だ", points: 2 },
      { id: "D", text: "機嫌も悪く、頭も回らない。できれば避けたい", points: 1 },
    ],
  },
  {
    id: "q8",
    text: "休みの日、平日と比べて「起きる時間」はどれくらい遅くなりますか？",
    category: "social",
    options: [
      { id: "A", text: "平日とまったく同じ時間に起きる", points: 5 },
      { id: "B", text: "平日より1時間くらい遅く起きる", points: 4 },
      { id: "C", text: "平日より2〜3時間遅く起きる", points: 2 },
      { id: "D", text: "平日の寝不足を取り戻すため、お昼過ぎまで寝てしまう", points: 1 },
    ],
  },
  {
    id: "q9",
    text: "朝起きて、カーテンを開けて「太陽の光」を浴びたとき、どう感じますか？",
    category: "stability",
    options: [
      { id: "A", text: "「今日も頑張ろう！」と元気が湧いてくる", points: 5 },
      { id: "B", text: "まぶしいけど、嫌な気分ではない", points: 4 },
      { id: "C", text: "まぶしくて少しイライラする", points: 2 },
      { id: "D", text: "まぶしいのは嫌。絶対にカーテンを開けたくない", points: 1 },
    ],
  },
  {
    id: "q10",
    text: "「あ、いいこと思いついた！」と、新しいアイデアがひらめくのはいつが多いですか？",
    category: "mind",
    options: [
      { id: "A", text: "朝、散歩やシャワーをしている時", points: 5 },
      { id: "B", text: "お昼前後の、活発に動いている時", points: 4 },
      { id: "C", text: "夕方、1日の仕事を終えようとしている時", points: 2 },
      { id: "D", text: "夜中、布団に入った時や静かな部屋にいる時", points: 1 },
    ],
  },
];
