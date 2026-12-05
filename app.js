(() => {
  const $ = (id) => document.getElementById(id);
  const HASHTAG = "パチンコ台診断";
  // 質問の配点・タイプ成分の対象になるタイプ（hidden のものを除く）
  const SCORED = Object.keys(TYPES).filter((k) => !TYPES[k].hidden);

  let current = 0;
  let picks = []; // 各質問で選んだ選択肢のindex

  function show(id) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    $(id).classList.add("active");
    window.scrollTo(0, 0);
  }

  function renderQuestion() {
    const q = QUESTIONS[current];
    $("qCount").textContent = `Q${current + 1} / ${QUESTIONS.length}`;
    $("qText").textContent = q.q;
    $("progressBar").style.width = `${(current / QUESTIONS.length) * 100}%`;
    $("backBtn").style.visibility = current === 0 ? "hidden" : "visible";

    const box = $("answers");
    box.innerHTML = "";
    q.a.forEach((ans, i) => {
      const b = document.createElement("button");
      b.className = "answer";
      b.textContent = ans.t;
      b.onclick = () => choose(i);
      box.appendChild(b);
    });
  }

  function choose(i) {
    picks[current] = i;
    current++;
    if (current < QUESTIONS.length) {
      renderQuestion();
    } else {
      const { top, scores } = calc();
      history.replaceState(null, "", `?r=${top}&s=${encodeScores(scores)}`);
      renderResult(top, scores);
    }
  }

  function calc() {
    const scores = Object.fromEntries(SCORED.map((k) => [k, 0]));
    picks.forEach((ai, qi) => {
      const s = QUESTIONS[qi].a[ai].scores;
      for (const k in s) scores[k] += s[k];
    });
    const max = Math.max(...Object.values(scores));
    const total = Object.values(scores).reduce((a, b) => a + b, 0);
    // 隠し結果: 決まった答え方をしたとき
    const isSecret =
      TYPES.saikyo &&
      SECRET_ANSWERS.length === QUESTIONS.length &&
      picks.every((ai, qi) => QUESTIONS[qi].a[ai].t === SECRET_ANSWERS[qi]);
    if (isSecret) return { top: "saikyo", scores };
    // 突出したタイプがなければ「???」
    if (TYPES.mystery && total > 0 && max / total < MYSTERY_THRESHOLD) {
      return { top: "mystery", scores };
    }
    // 同点の場合はランダムで決める
    const tops = Object.keys(scores).filter((k) => scores[k] === max);
    const top = tops[Math.floor(Math.random() * tops.length)];
    return { top, scores };
  }

  // 成分グラフをURLで共有できるよう、スコアを短い文字列にする
  function encodeScores(scores) {
    return SCORED.map((k) => Math.min(scores[k], 35).toString(36)).join("");
  }
  function decodeScores(str) {
    const keys = SCORED;
    if (!str || str.length !== keys.length) return null;
    const out = {};
    keys.forEach((k, i) => (out[k] = parseInt(str[i], 36) || 0));
    return out;
  }

  function renderResult(key, scores) {
    const t = TYPES[key];
    document.documentElement.style.setProperty("--type-color", t.color);
    $("rEmoji").textContent = t.emoji;
    $("rName").textContent = t.name;
    $("rCatch").textContent = t.catch || "";
    $("rCatch").style.display = t.catch ? "" : "none";
    $("rSpec").textContent = t.spec;
    $("rDesc").textContent = t.desc;
    $("rMachines").innerHTML = "";
    (t.machines.length ? t.machines : ["近日追加予定"]).forEach((m) => {
      // 機種は "文字列" か { name, url }。url があれば機種ページへのリンクにする
      const li = document.createElement("li");
      if (typeof m === "object" && m.url) {
        const a = document.createElement("a");
        a.href = m.url;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = m.name;
        li.appendChild(a);
      } else {
        li.textContent = typeof m === "object" ? m.name : m;
      }
      $("rMachines").appendChild(li);
    });
    const compat = document.querySelector(".compat");
    compat.style.display = t.good && t.bad ? "" : "none";
    if (t.good && t.bad) {
      $("rGood").textContent = `${TYPES[t.good].emoji} ${TYPES[t.good].name}`;
      $("rBad").textContent = `${TYPES[t.bad].emoji} ${TYPES[t.bad].name}`;
    }

    renderBreakdown(scores);

    const catchLine = t.catch ? `「${t.catch}」\n` : "";
    const text = `私が打つべきパチンコ台は…\n\n${t.emoji}【${t.name}】\n${catchLine}おすすめ: ${t.spec}\n\nあなたも診断してみて👇\n`;
    const url = `${location.origin}${location.pathname}?r=${key}`;
    $("shareBtn").href =
      "https://twitter.com/intent/tweet?" +
      new URLSearchParams({ text, url, hashtags: HASHTAG }).toString();

    $("saveBtn").onclick = () => saveImage(t);
    show("result");
  }

  function renderBreakdown(scores) {
    const box = $("rBreakdown");
    box.innerHTML = "";
    if (!scores) {
      box.previousElementSibling.style.display = "none";
      return;
    }
    box.previousElementSibling.style.display = "";
    const total = Object.values(scores).reduce((a, b) => a + b, 0) || 1;
    SCORED
      .slice()
      .sort((a, b) => scores[b] - scores[a])
      .forEach((k) => {
        const pct = Math.round((scores[k] / total) * 100);
        const row = document.createElement("div");
        row.className = "bd-row";
        row.innerHTML = `<span></span><div class="bd-bar"><div class="bd-fill"></div></div><span class="bd-pct">${pct}%</span>`;
        row.children[0].textContent = `${TYPES[k].emoji} ${TYPES[k].name}`;
        const fill = row.querySelector(".bd-fill");
        fill.style.width = `${pct}%`;
        fill.style.background = TYPES[k].color;
        box.appendChild(row);
      });
  }

  // 結果カードをPNG画像として保存（Xに画像付きで投稿する用）
  function saveImage(t) {
    const W = 1200, H = 675;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const ctx = c.getContext("2d");
    const font = '"Hiragino Kaku Gothic ProN","Noto Sans JP","Yu Gothic",sans-serif';

    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, t.color);
    g.addColorStop(1, "#0f0f1a");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.font = `bold 36px ${font}`;
    ctx.fillText("あなたが打つべきパチンコ台は…", W / 2, 110);
    ctx.font = `140px ${font}`;
    ctx.fillText(t.emoji, W / 2, 280);
    ctx.font = `bold 84px ${font}`;
    ctx.fillText(t.name, W / 2, 400);
    ctx.font = `bold 38px ${font}`;
    if (t.catch) ctx.fillText(`「${t.catch}」`, W / 2, 480);
    ctx.font = `32px ${font}`;
    ctx.fillText(`おすすめ: ${t.spec}`, W / 2, 560);
    ctx.font = `24px ${font}`;
    ctx.fillStyle = "rgba(255,255,255,.7)";
    ctx.fillText(`#${HASHTAG}`, W / 2, 630);

    const a = document.createElement("a");
    a.download = `pachinko-shindan-${t.name}.png`;
    a.href = c.toDataURL("image/png");
    a.click();
  }

  $("startBtn").onclick = () => {
    current = 0;
    picks = [];
    renderQuestion();
    show("quiz");
  };
  $("backBtn").onclick = () => {
    if (current > 0) {
      current--;
      renderQuestion();
    }
  };
  $("retryBtn").onclick = () => {
    history.replaceState(null, "", location.pathname);
    document.documentElement.style.removeProperty("--type-color");
    show("start");
  };

  // ?r=タイプ 付きのURLで来たら結果を直接表示（シェアされたリンク用）
  const params = new URLSearchParams(location.search);
  const r = params.get("r");
  if (r && TYPES[r]) renderResult(r, decodeScores(params.get("s")));
})();
