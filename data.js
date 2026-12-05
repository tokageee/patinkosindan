// 診断データ
// types: 結果タイプ。machines の機種例は自由に差し替えてください。
//   機種は "文字列" か { name: "機種名", url: "機種ページのURL" }（URL があるとリンクになる）。
// questions: 各選択肢の scores に、加点するタイプIDと点数を書く。

const TYPES = {
  bakuretsu: {
    name: "一撃万発ハンター",
    emoji: "🔥",
    color: "#e63946",
    spec: "ハイミドル / ラッキートリガー機",
    catch: "当たりは「量」より「デカさ」。",
    desc: "小さい当たりには興味なし。狙うは一撃で全てをひっくり返す大連チャン。負けた日の記憶はすぐ消えるが、万発出した日のことは一生語れるタイプ。",
    machines: [
      { name: "e牙狼12黄金騎士極限", url: "https://p-town.dmm.com/machines/4846" },
      { name: "e 東京喰種 超デカ超一撃ver.", url: "https://p-town.dmm.com/machines/5024" },
      { name: "eカケグルイ 7500ver", url: "https://p-town.dmm.com/machines/5004" },
      { name: "eフィーバー デッドマウント・デスプレイ 魂神9000", url: "https://p-town.dmm.com/machines/5013" },
    ],
    good: "speed",
    bad: "kotsukotsu",
  },
  kotsukotsu: {
    name: "コツコツ堅実派",
    emoji: "🐢",
    color: "#2a9d8f",
    spec: "安定志向の機種",
    catch: "勝ちより「負けない」を積み上げる。",
    desc: "予算と時間はきっちり管理。荒い波より安定感を重視し、少ない投資で長く遊ぶのが美学。財布と相談できる大人の打ち手。",
    machines: [
      { name: "P 新世紀エヴァンゲリオン -319 RED-", url: "https://p-town.dmm.com/machines/5091" },
      { name: "e ソードアート・オンライン アリシゼーション 夜空", url: "https://p-town.dmm.com/machines/5034" },
      { name: "e 魔法少女まどか☆マギカ3 時間遡行〜始まりの願い〜", url: "https://p-town.dmm.com/machines/4966" },
    ],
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
    machines: [
      { name: "e86-エイティシックス-", url: "https://p-town.dmm.com/machines/4985" },
      { name: "eフィーバー妖怪ウォッチ", url: "https://p-town.dmm.com/machines/5081" },
      { name: "e ソードアート・オンライン 閃光の軌跡", url: "https://p-town.dmm.com/machines/4687" },
      { name: "Pフィーバーブルーロック Light ver.", url: "https://p-town.dmm.com/machines/5036" },
    ],
    good: "bakuretsu",
    bad: "riron",
  },
  trend: {
    name: "流行り物好き",
    emoji: "📈",
    color: "#b5e48c",
    spec: "話題の人気機種",
    catch: "みんなが打ってる台が、いちばん楽しい。",
    desc: "SNSで話題になった台は一度は触っておきたい。稼働の多い島に自然と吸い寄せられ、打った感想をすぐ誰かと共有したくなる、ホールのトレンドセッタータイプ。",
    machines: [
      { name: "e 東京喰種", url: "https://p-town.dmm.com/machines/4782" },
      { name: "e Re:ゼロから始める異世界生活 鬼がかり2", url: "https://p-town.dmm.com/machines/5094" },
      { name: "eリコリス・リコイル", url: "https://p-town.dmm.com/machines/4982" },
    ],
    good: "otaku",
    bad: "iyashi",
  },
  // どのタイプにも当てはまらない人向けのレア結果。
  // hidden: true のタイプは質問の配点・タイプ成分の対象外。
  mystery: {
    name: "???",
    emoji: "❓",
    color: "#6c757d",
    spec: "通称クソ台",
    catch: "診断不能。あなたを満たせる台は、普通の台じゃない。",
    desc: "どのタイプにも当てはまらなかった、選ばれし打ち手。みんなが避ける台にこそ、あなただけの楽しみが眠っている。周りに笑われても、その台を愛せるのはあなたしかいない。",
    machines: [],
    good: null,
    bad: null,
    hidden: true,
  },
  // 隠し結果。SECRET_ANSWERS の選択肢を全部選んだときだけ出る。
  saikyo: {
    name: "最強の求道者",
    emoji: "👑",
    color: "#ffc300",
    spec: "最強",
    catch: "",
    desc: "もうこれ以外打つな",
    machines: [
      { name: "eプリンセス・プリンシパル", url: "https://p-town.dmm.com/machines/5106" },
    ],
    good: null,
    bad: null,
    hidden: true,
  },
  speed: {
    name: "スピード中毒者",
    emoji: "⚡",
    color: "#f4a261",
    spec: "高速消化ST / 1種2種混合機",
    catch: "右打ち中のスピード感が生きがい。",
    desc: "待つのが苦手。当たったら一瞬で出玉が増えていくあの感覚にハマっている。RUSH中の高速消化にこそ価値があると信じるタイプ。",
    machines: [
      { name: "e 北斗の拳11 暴凶星", url: "https://p-town.dmm.com/machines/4897" },
      { name: "eフィーバーもののがたり", url: "https://p-town.dmm.com/machines/4876" },
      { name: "eフィーバー炎炎ノ消防隊2 紅丸ver.", url: "https://p-town.dmm.com/machines/4811" },
    ],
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

// 1位のタイプの得点が全体のこの割合未満なら「???」（mystery）にする。
// 大きくするほど「???」が出やすくなる。0 にすると出なくなる。
const MYSTERY_THRESHOLD = 0.2;

// 隠し結果「最強の求道者」（saikyo）が出る答え方。
// 質問の順に、選ぶ選択肢の文言を書く（QUESTIONS の文言と完全に一致させる）。
const SECRET_ANSWERS = [
  "新台コーナーに直行",
  "財布の中身全部",
  "RUSH突入して右打ち開始",
  "ここからが本番",
  "負けが続いても、いつか万発出せればいい",
  "スペックと回転率",
  "一撃で負けを全部取り返せるところ",
  "よし、ここから万発コースだ",
];

const QUESTIONS = [
  {
    q: "ホールに入って最初にすることは？",
    a: [
      { t: "データランプで回転数をチェック", scores: { riron: 3, kotsukotsu: 1 } },
      { t: "新台コーナーに直行", scores: { trend: 2, otaku: 1, gamble: 1 } },
      { t: "いつもの台に一直線", scores: { iyashi: 3 } },
      { t: "なんとなく店内を一周", scores: { gamble: 1, hane: 2 } },
    ],
  },
  {
    q: "今日の予算は？",
    a: [
      { t: "1万円以内できっちり", scores: { kotsukotsu: 3, iyashi: 1 } },
      { t: "3万円くらいまで", scores: { riron: 1, otaku: 2, speed: 1 } },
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
      { t: "話題の新台で初当たりを引いた瞬間", scores: { trend: 3, otaku: 1 } },
    ],
  },
  {
    q: "500回転ハマりました。どうする？",
    a: [
      { t: "遊タイムまで追う", scores: { riron: 3 } },
      { t: "ここからが本番", scores: { gamble: 2, bakuretsu: 1 } },
      { t: "今日は帰る", scores: { kotsukotsu: 3 } },
      { t: "隣の台に移動", scores: { speed: 1, hane: 2 } },
    ],
  },
  {
    q: "理想の勝ち方は？",
    a: [
      { t: "負けが続いても、いつか万発出せればいい", scores: { bakuretsu: 3 } },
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
      { t: "今いちばん話題になっているか", scores: { trend: 3 } },
    ],
  },
  {
    q: "友達に「パチンコの魅力って？」と聞かれたら？",
    a: [
      { t: "一撃で負けを全部取り返せるところ", scores: { bakuretsu: 2 } },
      { t: "ぼーっとできる時間", scores: { iyashi: 2, kotsukotsu: 1 } },
      { t: "あのスピード感", scores: { speed: 3 } },
      { t: "玉の動きが見てて面白い", scores: { hane: 3 } },
      { t: "話題の台をみんなで語れる", scores: { trend: 3 } },
    ],
  },
  {
    q: "大当たりしました。最初に思うことは？",
    a: [
      { t: "よし、ここから万発コースだ", scores: { bakuretsu: 3 } },
      { t: "早く右打ちさせてくれ", scores: { speed: 3 } },
      { t: "今日の収支いくらになる？", scores: { riron: 2, kotsukotsu: 2 } },
      { t: "今の演出、もう一回見たい", scores: { otaku: 3 } },
      { t: "やっぱり俺の直感は正しかった", scores: { gamble: 3 } },
      { t: "早くXに報告しなきゃ", scores: { trend: 3 } },
    ],
  },
];
