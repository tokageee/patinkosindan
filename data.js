// 診断データ
// types: 結果タイプ。machines の機種例は自由に差し替えてください。
// questions: 各選択肢の scores に、加点するタイプIDと点数を書く。

const TYPES = {
  bakuretsu: {
    name: "一撃万発ハンター",
    emoji: "🔥",
    color: "#e63946",
    spec: "ハイミドル / ラッキートリガー機",
    catch: "当たりは「量」より「デカさ」。",
    desc: "小さい当たりには興味なし。狙うは一撃で全てをひっくり返す大連チャン。負けた日の記憶はすぐ消えるが、万発出した日のことは一生語れるタイプ。",
    machines: ["北斗の拳シリーズ（ミドル）", "牙狼シリーズ", "ラッキートリガー搭載機"],
    good: "speed",
    bad: "kotsukotsu",
  },
  kotsukotsu: {
    name: "コツコツ堅実派",
    emoji: "🐢",
    color: "#2a9d8f",
    spec: "甘デジ / ライトミドル",
    catch: "勝ちより「負けない」を積み上げる。",
    desc: "予算と時間はきっちり管理。当たりの軽さを重視し、少ない投資で長く遊ぶのが美学。財布と相談できる大人の打ち手。",
    machines: ["海物語シリーズ（甘デジ）", "各種 甘デジ（1/99前後）", "ライトミドル機"],
    good: "riron",
    bad: "bakuretsu",
  },
  iyashi: {
    name: "まったり癒し系",
    emoji: "🐠",
    color: "#4895ef",
    spec: "海物語系ミドル",
    catch: "パチンコは勝負じゃなくてサウナ。",
    desc: "激しい演出より、いつもの安心感。魚群が来ればそれでいい。台の前に座るとなぜか心が落ち着く、ホールの常連さんタイプ。",
    machines: ["海物語シリーズ（ミドル）", "シンプル演出の定番機"],
    good: "kotsukotsu",
    bad: "speed",
  },
  otaku: {
    name: "演出ガチ勢",
    emoji: "🎬",
    color: "#9b5de5",
    spec: "アニメ・映画タイアップ機",
    catch: "当たらなくても、あの予告が見たい。",
    desc: "出玉よりも原作愛。激アツ演出の法則は全部頭に入っている。新台の演出動画は導入前にチェック済みのタイプ。",
    machines: ["エヴァンゲリオンシリーズ", "ルパン三世シリーズ", "人気アニメのタイアップ新台"],
    good: "bakuretsu",
    bad: "riron",
  },
  speed: {
    name: "スピード中毒者",
    emoji: "⚡",
    color: "#f4a261",
    spec: "高速消化ST / 1種2種混合機",
    catch: "右打ち中のスピード感が生きがい。",
    desc: "待つのが苦手。当たったら一瞬で出玉が増えていくあの感覚にハマっている。RUSH中の高速消化にこそ価値があると信じるタイプ。",
    machines: ["高速消化ST機", "1種2種混合機", "大当たり時間短めのRUSH機"],
    good: "bakuretsu",
    bad: "iyashi",
  },
  hane: {
    name: "役物ロマン主義者",
    emoji: "🎯",
    color: "#06d6a0",
    spec: "羽根モノ / 役物抽選機",
    catch: "玉の動きに一喜一憂したい。",
    desc: "液晶より物理。玉がV入賞するかどうか、その一瞬に全てを懸ける。パチンコの原点を愛するクラシックなタイプ。",
    machines: ["羽根モノ", "役物抽選のある機種", "物理的なギミック重視の台"],
    good: "iyashi",
    bad: "otaku",
  },
  riron: {
    name: "期待値の理論派",
    emoji: "🧮",
    color: "#e9c46a",
    spec: "遊タイム・天井狙い / ボーダー重視",
    catch: "勝ちは運じゃなく、計算で作る。",
    desc: "回転率・ボーダー・期待値。台選びの時点で勝負はついていると考える。ホールに入る前から計画が完成しているタイプ。",
    machines: ["遊タイム搭載機", "ボーダーの低いミドル機", "データ公開の多い定番機"],
    good: "kotsukotsu",
    bad: "otaku",
  },
  gamble: {
    name: "直感ギャンブラー",
    emoji: "🎲",
    color: "#ff006e",
    spec: "新台 / その日の気分で全部",
    catch: "台が呼んでる。それが根拠。",
    desc: "データ？見ない。なんとなく光って見えた台に座る。ハマるときはとことんハマるが、引いたときの強さは誰より強い、ある意味最強のタイプ。",
    machines: ["その日の新台", "誰も座っていない島の角台", "名前がなんとなく好きな台"],
    good: "speed",
    bad: "riron",
  },
};

const QUESTIONS = [
  {
    q: "ホールに入って最初にすることは？",
    a: [
      { t: "データランプで回転数をチェック", scores: { riron: 3, kotsukotsu: 1 } },
      { t: "新台コーナーに直行", scores: { otaku: 2, gamble: 2 } },
      { t: "いつもの台に一直線", scores: { iyashi: 3 } },
      { t: "なんとなく店内を一周", scores: { gamble: 1, hane: 2 } },
    ],
  },
  {
    q: "今日の予算は？",
    a: [
      { t: "1万円以内できっちり", scores: { kotsukotsu: 3, iyashi: 1 } },
      { t: "3万円くらいまで", scores: { riron: 1, otaku: 1, speed: 1 } },
      { t: "財布の中身全部", scores: { bakuretsu: 3, gamble: 1 } },
      { t: "決めてない", scores: { gamble: 3 } },
    ],
  },
  {
    q: "一番テンションが上がる瞬間は？",
    a: [
      { t: "激アツ予告が来た瞬間", scores: { otaku: 3 } },
      { t: "RUSH突入して右打ち開始", scores: { speed: 3, bakuretsu: 1 } },
      { t: "玉がVに吸い込まれた瞬間", scores: { hane: 3 } },
      { t: "魚群が泳いだ瞬間", scores: { iyashi: 3 } },
    ],
  },
  {
    q: "500回転ハマりました。どうする？",
    a: [
      { t: "遊タイムまで追う", scores: { riron: 3 } },
      { t: "ここからが本番", scores: { bakuretsu: 2, gamble: 2 } },
      { t: "今日は帰る", scores: { kotsukotsu: 3 } },
      { t: "隣の台に移動", scores: { speed: 1, hane: 2 } },
    ],
  },
  {
    q: "理想の勝ち方は？",
    a: [
      { t: "1万発オーバーの一撃", scores: { bakuretsu: 3 } },
      { t: "少しずつプラスを積み重ねる", scores: { kotsukotsu: 3, riron: 1 } },
      { t: "短時間でサクッと勝つ", scores: { speed: 3 } },
      { t: "勝ち負けより楽しめたら勝ち", scores: { iyashi: 3, otaku: 1 } },
    ],
  },
  {
    q: "台選びで一番大事なのは？",
    a: [
      { t: "スペックと回転率", scores: { riron: 3 } },
      { t: "好きな作品かどうか", scores: { otaku: 3 } },
      { t: "盤面の釘と役物の動き", scores: { hane: 3, riron: 1 } },
      { t: "その日の直感", scores: { gamble: 3 } },
    ],
  },
  {
    q: "友達に「パチンコの魅力って？」と聞かれたら？",
    a: [
      { t: "人生変わる一撃がある", scores: { bakuretsu: 3 } },
      { t: "ぼーっとできる時間", scores: { iyashi: 2, kotsukotsu: 1 } },
      { t: "あのスピード感", scores: { speed: 3 } },
      { t: "玉の動きが見てて面白い", scores: { hane: 3 } },
    ],
  },
  {
    q: "大当たりしました。最初に思うことは？",
    a: [
      { t: "RUSH入るかな…", scores: { bakuretsu: 2, speed: 2 } },
      { t: "今日の収支いくらになる？", scores: { riron: 2, kotsukotsu: 2 } },
      { t: "今の演出、もう一回見たい", scores: { otaku: 3 } },
      { t: "やっぱり俺の直感は正しかった", scores: { gamble: 3 } },
    ],
  },
];
