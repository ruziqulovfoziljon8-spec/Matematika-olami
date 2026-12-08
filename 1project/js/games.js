/* ============================================================
   Aqlvoy — Bilim O'yinlari  (games.js)
   8 ta interaktiv mini-o'yin: 1-4 sinf o'quvchilari uchun
   ============================================================ */

"use strict";

/* ─────────────────────────────────────────────────────────────
   SHARED UTILITIES
   ───────────────────────────────────────────────────────────── */

/** Fisher-Yates shuffle — returns a NEW array */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Update a score-pill element */
function updateScore(pillId, score) {
  const el = document.getElementById(pillId);
  if (el) el.textContent = `⭐ ${score}`;
}

/** Launch coloured confetti pieces */
function launchConfetti(count = 48) {
  const colors = [
    "#FFD54F",
    "#F48FB1",
    "#66BB6A",
    "#4FC3F7",
    "#FFB74D",
    "#CE93D8",
  ];
  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.className = "mg-confetti";
    el.style.cssText = [
      `left:${Math.random() * 100}vw`,
      `background:${colors[i % colors.length]}`,
      `animation-duration:${0.9 + Math.random() * 1.2}s`,
      `animation-delay:${Math.random() * 0.5}s`,
      `width:${8 + Math.random() * 8}px`,
      `height:${8 + Math.random() * 8}px`,
      `border-radius:${Math.random() > 0.5 ? "50%" : "3px"}`,
    ].join(";");
    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  }
}

/**
 * Show a results modal.
 * @param {object} opts
 * @param {string}   opts.emoji
 * @param {string}   opts.title
 * @param {number}   opts.score
 * @param {number}   opts.total
 * @param {string}   opts.message
 * @param {Function} opts.onRestart
 * @param {string}   [opts.extraInfo]   — optional extra line (e.g. time/moves)
 */
function showResultsModal({
  emoji,
  title,
  score,
  total,
  message,
  onRestart,
  extraInfo = "",
}) {
  document.getElementById("mg-results-modal")?.remove();

  const pct = Math.round((score / Math.max(total, 1)) * 100);
  const stars = pct >= 100 ? "⭐⭐⭐" : pct >= 70 ? "⭐⭐" : "⭐";

  const modal = document.createElement("div");
  modal.id = "mg-results-modal";
  modal.className = "mg-modal-overlay";
  modal.innerHTML = `
    <div class="mg-modal" role="dialog" aria-modal="true">
      <div class="mg-modal__emoji">${emoji}</div>
      <h2 class="mg-modal__title">${title}</h2>
      <div class="mg-modal__stars">${stars}</div>
      <div class="mg-modal__score">${score} / ${total} <span>(${pct}%)</span></div>
      ${extraInfo ? `<p class="mg-modal__extra">${extraInfo}</p>` : ""}
      <p class="mg-modal__msg">${message}</p>
      <button class="btn mg-modal__btn" id="mg-modal-restart">🔄 Qayta o'ynash</button>
    </div>
  `;
  document.body.appendChild(modal);
  requestAnimationFrame(() => modal.classList.add("mg-modal-overlay--show"));

  modal.querySelector("#mg-modal-restart").addEventListener("click", () => {
    modal.classList.remove("mg-modal-overlay--show");
    setTimeout(() => {
      modal.remove();
      onRestart();
    }, 300);
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("mg-modal-overlay--show");
      setTimeout(() => modal.remove(), 300);
    }
  });

  if (pct >= 70) launchConfetti();
}

/** Build the standard in-game header (progress + score pill) */
function buildHeader(qIndex, totalQ, score, pillId) {
  const prog = Math.round((qIndex / totalQ) * 100);
  return `
    <div class="mg-game-header">
      <div class="mg-progress-wrap">
        <div class="mg-progress-bar">
          <div class="mg-progress-fill" style="width:${prog}%"></div>
        </div>
        <span class="mg-q-counter">${qIndex + 1} / ${totalQ}</span>
      </div>
      <div class="mg-score-pill" id="${pillId}">⭐ ${score}</div>
    </div>`;
}

/** Show a "Start Game" splash screen and return a Promise resolved on click */
function showStartScreen(
  container,
  { emoji, title, description, btnLabel = "▶️ Boshlash", color = "var(--mint)" }
) {
  return new Promise((resolve) => {
    container.innerHTML = `
      <div class="mg-start-screen">
        <div class="mg-start-emoji">${emoji}</div>
        <h3 class="mg-start-title">${title}</h3>
        <p class="mg-start-desc">${description}</p>
        <button class="btn mg-start-btn" id="mg-start-btn" style="background:${color}">
          ${btnLabel}
        </button>
      </div>`;
    container
      .querySelector("#mg-start-btn")
      .addEventListener("click", resolve, { once: true });
  });
}

/* ─────────────────────────────────────────────────────────────
   GAME 1 — HARF MOSLASHTIRISH  (Letter Matching)  ·  1-sinf
   ───────────────────────────────────────────────────────────── */
function initGame1() {
  const TOTAL_Q = 10;
  const LETTERS = [
    { letter: "A", wrong: ["B", "C", "D"] },
    { letter: "B", wrong: ["D", "P", "R"] },
    { letter: "D", wrong: ["B", "T", "G"] },
    { letter: "E", wrong: ["A", "I", "O"] },
    { letter: "F", wrong: ["P", "V", "T"] },
    { letter: "G", wrong: ["D", "K", "Q"] },
    { letter: "H", wrong: ["N", "M", "K"] },
    { letter: "I", wrong: ["L", "J", "T"] },
    { letter: "J", wrong: ["I", "Y", "G"] },
    { letter: "K", wrong: ["H", "G", "Q"] },
    { letter: "L", wrong: ["I", "T", "J"] },
    { letter: "M", wrong: ["N", "H", "W"] },
    { letter: "N", wrong: ["M", "H", "U"] },
    { letter: "O", wrong: ["Q", "D", "G"] },
    { letter: "P", wrong: ["B", "F", "R"] },
    { letter: "Q", wrong: ["O", "G", "K"] },
    { letter: "R", wrong: ["P", "B", "N"] },
    { letter: "S", wrong: ["Z", "C", "X"] },
    { letter: "T", wrong: ["D", "L", "J"] },
    { letter: "U", wrong: ["V", "N", "W"] },
    { letter: "V", wrong: ["U", "W", "F"] },
    { letter: "X", wrong: ["K", "H", "Z"] },
    { letter: "Y", wrong: ["J", "I", "V"] },
    { letter: "Z", wrong: ["S", "X", "C"] },
  ];

  const container = document.getElementById("game1-area");
  if (!container) return;

  let questions, qIndex, score, answered;

  function startGame() {
    questions = shuffle(LETTERS).slice(0, TOTAL_Q);
    qIndex = score = 0;
    answered = false;
    render();
  }

  function render() {
    if (qIndex >= TOTAL_Q) {
      endGame();
      return;
    }
    const q = questions[qIndex];
    const opts = shuffle([q.letter, ...q.wrong]);

    container.innerHTML = `
      ${buildHeader(qIndex, TOTAL_Q, score, "g1-score")}
      <p class="mg-instruction">Katta harfni toping! 🔍</p>
      <div class="mg-letter-display">${q.letter}</div>
      <div class="mg-choices-grid">
        ${opts
          .map(
            (o) => `<button class="mg-choice-btn" data-val="${o}">${o}</button>`
          )
          .join("")}
      </div>
      <div class="mg-feedback" id="g1-fb"></div>`;

    answered = false;
    container
      .querySelectorAll(".mg-choice-btn")
      .forEach((btn) =>
        btn.addEventListener("click", () => handleAnswer(btn, q.letter))
      );
  }

  function handleAnswer(btn, correct) {
    if (answered) return;
    answered = true;
    const ok = btn.dataset.val === correct;
    if (ok) {
      score++;
      btn.classList.add("mg-correct");
      updateScore("g1-score", score);
      document.getElementById(
        "g1-fb"
      ).innerHTML = `<span class="mg-feedback--ok">🎉 Ajoyib! To'g'ri!</span>`;
      launchConfetti(18);
    } else {
      btn.classList.add("mg-wrong");
      container.querySelectorAll(".mg-choice-btn").forEach((b) => {
        if (b.dataset.val === correct) b.classList.add("mg-correct");
      });
      document.getElementById(
        "g1-fb"
      ).innerHTML = `<span class="mg-feedback--err">😊 Xavotir olma, davom et!</span>`;
    }
    setTimeout(() => {
      qIndex++;
      render();
    }, 1100);
  }

  function endGame() {
    const msg =
      score >= TOTAL_Q
        ? "Zo'r! Barcha harflarni bildingiz! 🏆"
        : score >= 7
        ? "Juda yaxshi! Ko'proq mashq qiling! 💪"
        : "Davom eting! Mashq qilsangiz yaxshi bo'ladi! 📚";
    container.innerHTML = "";
    showResultsModal({
      emoji: "🔤",
      title: "Harf Moslashtirish yakunlandi!",
      score,
      total: TOTAL_Q,
      message: msg,
      onRestart: startGame,
    });
  }

  document
    .getElementById("game1-restart")
    ?.addEventListener("click", startGame);
  startGame();
}

/* ─────────────────────────────────────────────────────────────
   GAME 2 — RAQAMLAR SOLISHTIRISH  (Number Comparison)  ·  2-sinf
   ───────────────────────────────────────────────────────────── */
function initGame2() {
  const TOTAL_Q = 10;
  const container = document.getElementById("game2-area");
  if (!container) return;

  let questions, qIndex, score, answered;

  function genPair() {
    const a = Math.floor(Math.random() * 99) + 1;
    let b = Math.floor(Math.random() * 99) + 1;
    if (Math.random() < 0.2) b = a;
    return { a, b, correct: a > b ? ">" : a < b ? "<" : "=" };
  }

  function startGame() {
    questions = Array.from({ length: TOTAL_Q }, genPair);
    qIndex = score = 0;
    answered = false;
    render();
  }

  function render() {
    if (qIndex >= TOTAL_Q) {
      endGame();
      return;
    }
    const q = questions[qIndex];

    container.innerHTML = `
      ${buildHeader(qIndex, TOTAL_Q, score, "g2-score")}
      <p class="mg-instruction">To'g'ri belgini tanlang! ✏️</p>
      <div class="mg-compare-row">
        <div class="mg-compare-num">${q.a}</div>
        <div class="mg-compare-blank" id="g2-blank">?</div>
        <div class="mg-compare-num">${q.b}</div>
      </div>
      <div class="mg-symbol-btns">
        <button class="mg-symbol-btn" data-val=">">&gt;</button>
        <button class="mg-symbol-btn" data-val="=">=</button>
        <button class="mg-symbol-btn" data-val="<">&lt;</button>
      </div>
      <div class="mg-feedback" id="g2-fb"></div>`;

    answered = false;
    container
      .querySelectorAll(".mg-symbol-btn")
      .forEach((btn) =>
        btn.addEventListener("click", () => handleAnswer(btn, q.correct))
      );
  }

  function handleAnswer(btn, correct) {
    if (answered) return;
    answered = true;
    const blank = document.getElementById("g2-blank");
    const ok = btn.dataset.val === correct;
    if (ok) {
      score++;
      btn.classList.add("mg-correct");
      if (blank) {
        blank.textContent = correct;
        blank.classList.add("mg-blank-correct");
      }
      document.getElementById(
        "g2-fb"
      ).innerHTML = `<span class="mg-feedback--ok">🎉 To'g'ri! Barakalla!</span>`;
      launchConfetti(18);
    } else {
      btn.classList.add("mg-wrong");
      container.querySelectorAll(".mg-symbol-btn").forEach((b) => {
        if (b.dataset.val === correct) b.classList.add("mg-correct");
      });
      if (blank) {
        blank.textContent = correct;
        blank.classList.add("mg-blank-correct");
      }
      document.getElementById(
        "g2-fb"
      ).innerHTML = `<span class="mg-feedback--err">😊 To'g'ri javob: "${correct}"</span>`;
    }
    setTimeout(() => {
      qIndex++;
      render();
    }, 1200);
  }

  function endGame() {
    const msg =
      score >= TOTAL_Q
        ? "Mukammal! Siz matematik dahosiz! 🏆"
        : score >= 7
        ? "Juda yaxshi natija! 💪"
        : "Davom eting, yaxshi bo'lasiz! 📚";
    container.innerHTML = "";
    showResultsModal({
      emoji: "🔢",
      title: "Raqamlar Solishtirish yakunlandi!",
      score,
      total: TOTAL_Q,
      message: msg,
      onRestart: startGame,
    });
  }

  document
    .getElementById("game2-restart")
    ?.addEventListener("click", startGame);
  startGame();
}

/* ─────────────────────────────────────────────────────────────
   GAME 3 — TEZKOR MATEMATIKA  (Quick Math)  ·  3-sinf
   Now has a Start button — timer only begins after click.
   ───────────────────────────────────────────────────────────── */
function initGame3() {
  const TOTAL_Q = 10;
  const TIME_PER_Q = 15;
  const container = document.getElementById("game3-area");
  if (!container) return;

  let questions, qIndex, score, answered, timerInterval, timeLeft;

  function genQuestion() {
    const ops = ["+", "-"];
    const op = ops[Math.floor(Math.random() * ops.length)];
    let a, b;
    if (op === "+") {
      a = ~~(Math.random() * 50) + 1;
      b = ~~(Math.random() * 50) + 1;
    } else {
      a = ~~(Math.random() * 50) + 10;
      b = ~~(Math.random() * a) + 1;
    }
    const correct = op === "+" ? a + b : a - b;
    const wrongs = new Set();
    while (wrongs.size < 3) {
      const w = correct + ~~(Math.random() * 10) - 5;
      if (w !== correct && w >= 0) wrongs.add(w);
    }
    return { a, b, op, correct, opts: shuffle([correct, ...wrongs]) };
  }

  /* Show idle start screen */
  function showStart() {
    clearInterval(timerInterval);
    showStartScreen(container, {
      emoji: "🧮",
      title: "Tezkor Matematika",
      description:
        "10 ta qo'shish va ayirish masalasi.<br>Har savol uchun <b>15 soniya</b> vaqt beriladi.<br>Tezroq javob bersangiz — ko'proq ball!",
      btnLabel: "▶️ O'yinni boshlash",
      color: "var(--mint)",
    }).then(startGame);
  }

  function startGame() {
    questions = Array.from({ length: TOTAL_Q }, genQuestion);
    qIndex = score = 0;
    answered = false;
    clearInterval(timerInterval);
    render();
  }

  function startTimer() {
    timeLeft = TIME_PER_Q;
    updateTimerEl();
    timerInterval = setInterval(() => {
      timeLeft--;
      updateTimerEl();
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        timeExpired();
      }
    }, 1000);
  }

  function updateTimerEl() {
    const el = document.getElementById("g3-timer");
    if (!el) return;
    el.textContent = `⏱ ${timeLeft}s`;
    el.className = "mg-timer-pill" + (timeLeft <= 5 ? " mg-timer-urgent" : "");
  }

  function render() {
    if (qIndex >= TOTAL_Q) {
      endGame();
      return;
    }
    clearInterval(timerInterval);
    const q = questions[qIndex];

    container.innerHTML = `
      ${buildHeader(qIndex, TOTAL_Q, score, "g3-score")}
      <div class="mg-timer-row"><div class="mg-timer-pill" id="g3-timer">⏱ ${TIME_PER_Q}s</div></div>
      <p class="mg-instruction">Natijani toping! 🧮</p>
      <div class="mg-math-expr">${q.a} ${q.op} ${
      q.b
    } = <span class="mg-math-q">?</span></div>
      <div class="mg-choices-grid mg-choices-grid--2x2">
        ${q.opts
          .map(
            (o) =>
              `<button class="mg-choice-btn mg-choice-btn--num" data-val="${o}">${o}</button>`
          )
          .join("")}
      </div>
      <div class="mg-feedback" id="g3-fb"></div>`;

    answered = false;
    container
      .querySelectorAll(".mg-choice-btn")
      .forEach((btn) =>
        btn.addEventListener("click", () => handleAnswer(btn, q.correct))
      );
    startTimer();
  }

  function handleAnswer(btn, correct) {
    if (answered) return;
    answered = true;
    clearInterval(timerInterval);
    const ok = parseInt(btn.dataset.val) === correct;
    if (ok) {
      const bonus = Math.max(1, Math.ceil(timeLeft / 5));
      score += bonus;
      btn.classList.add("mg-correct");
      updateScore("g3-score", score);
      document.getElementById(
        "g3-fb"
      ).innerHTML = `<span class="mg-feedback--ok">🎉 To'g'ri! +${bonus} ball!</span>`;
      launchConfetti(20);
    } else {
      btn.classList.add("mg-wrong");
      container.querySelectorAll(".mg-choice-btn").forEach((b) => {
        if (parseInt(b.dataset.val) === correct) b.classList.add("mg-correct");
      });
      document.getElementById(
        "g3-fb"
      ).innerHTML = `<span class="mg-feedback--err">😊 To'g'ri javob: ${correct}</span>`;
    }
    setTimeout(() => {
      qIndex++;
      render();
    }, 1200);
  }

  function timeExpired() {
    if (answered) return;
    answered = true;
    const q = questions[qIndex];
    container.querySelectorAll(".mg-choice-btn").forEach((b) => {
      if (parseInt(b.dataset.val) === q.correct) b.classList.add("mg-correct");
    });
    document.getElementById(
      "g3-fb"
    ).innerHTML = `<span class="mg-feedback--err">⏰ Vaqt tugadi! Javob: ${q.correct}</span>`;
    setTimeout(() => {
      qIndex++;
      render();
    }, 1400);
  }

  function endGame() {
    clearInterval(timerInterval);
    const msg =
      score >= TOTAL_Q * 2
        ? "Siz matematik qahramonsiz! 🏆"
        : score >= TOTAL_Q
        ? "Juda ajoyib! 💪"
        : "Davom eting, mashq qiling! 📚";
    container.innerHTML = "";
    showResultsModal({
      emoji: "🧮",
      title: "Tezkor Matematika yakunlandi!",
      score,
      total: TOTAL_Q * 3,
      message: msg,
      onRestart: showStart,
    });
  }

  /* Restart btn resets to start screen */
  document.getElementById("game3-restart")?.addEventListener("click", () => {
    clearInterval(timerInterval);
    showStart();
  });

  showStart(); // ← idle screen on load, NOT auto-start
}

/* ─────────────────────────────────────────────────────────────
   GAME 4 — SO'ZNI TARTIBLASH  (Word Unscramble)  ·  4-sinf
   ───────────────────────────────────────────────────────────── */
function initGame4() {
  const TOTAL_Q = 10;
  const WORDS = [
    { word: "KITOB", hint: "📚 O'qish uchun ishlatiladi" },
    { word: "DAFTAR", hint: "📓 Yozish uchun ishlatiladi" },
    { word: "QALAM", hint: "✏️ Yozish asbobi" },
    { word: "SINF", hint: "🏫 O'qish joyi" },
    { word: "DOSKA", hint: "⬛ Ustoz yozadigan joy" },
    { word: "PARTA", hint: "🪑 O'quvchi o'tiradigan joy" },
    { word: "MAKTAB", hint: "🏫 Ta'lim muassasasi" },
    { word: "USTOZ", hint: "👨‍🏫 O'qituvchi" },
    { word: "DARSLAR", hint: "📖 Maktabdagi mashg'ulotlar" },
    { word: "FANLAR", hint: "🔬 O'qiladigan predmetlar" },
    { word: "IMTIHON", hint: "📝 Bilimni tekshirish" },
    { word: "TOPSHIRIQ", hint: "✍️ Uy vazifasi" },
    { word: "RUCHKA", hint: "🖊️ Yozish uchun qalam turi" },
    { word: "LINEYKA", hint: "📏 O'lchash asbobi" },
    { word: "PORTFEL", hint: "🎒 Kitob solinadigan sumka" },
  ];

  const container = document.getElementById("game4-area");
  if (!container) return;

  let questions, qIndex, score, answered;

  function scramble(word) {
    let res,
      tries = 0;
    const arr = word.split("");
    do {
      res = shuffle(arr).join("");
      tries++;
    } while (res === word && tries < 20);
    return res;
  }

  function startGame() {
    questions = shuffle(WORDS)
      .slice(0, TOTAL_Q)
      .map((w) => ({ ...w, scrambled: scramble(w.word) }));
    qIndex = score = 0;
    answered = false;
    render();
  }

  function render() {
    if (qIndex >= TOTAL_Q) {
      endGame();
      return;
    }
    const q = questions[qIndex];

    container.innerHTML = `
      ${buildHeader(qIndex, TOTAL_Q, score, "g4-score")}
      <p class="mg-instruction">Harflarni to'g'ri tartiblang! 🔡</p>
      <div class="mg-hint-badge">${q.hint}</div>
      <div class="mg-scrambled-word">
        ${q.scrambled
          .split("")
          .map((l) => `<span class="mg-letter-chip">${l}</span>`)
          .join("")}
      </div>
      <form class="mg-word-form" id="g4-form" autocomplete="off">
        <input class="mg-word-input" id="g4-input" type="text"
               placeholder="Javobingizni yozing…"
               maxlength="${q.word.length + 2}"
               autocomplete="off" autocorrect="off"
               autocapitalize="characters" spellcheck="false">
        <button type="submit" class="btn mg-submit-btn">✅ Tekshirish</button>
      </form>
      <div class="mg-feedback" id="g4-fb"></div>`;

    const input = document.getElementById("g4-input");
    const form = document.getElementById("g4-form");
    input.focus();
    answered = false;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (answered) return;
      handleAnswer(input.value.trim().toUpperCase(), q.word);
    });
  }

  function handleAnswer(userAns, correct) {
    answered = true;
    const ok = userAns === correct;
    const input = document.getElementById("g4-input");
    const form = document.getElementById("g4-form");
    if (ok) {
      score++;
      updateScore("g4-score", score);
      if (input) input.classList.add("mg-input-correct");
      document.getElementById(
        "g4-fb"
      ).innerHTML = `<span class="mg-feedback--ok">🎉 Zo'r! "${correct}" — to'g'ri!</span>`;
      launchConfetti(22);
    } else {
      if (input) input.classList.add("mg-input-wrong");
      document.getElementById(
        "g4-fb"
      ).innerHTML = `<span class="mg-feedback--err">😊 To'g'ri so'z: <b>${correct}</b></span>`;
    }
    if (form)
      form
        .querySelectorAll("input,button")
        .forEach((el) => (el.disabled = true));
    setTimeout(() => {
      qIndex++;
      render();
    }, 1400);
  }

  function endGame() {
    const msg =
      score >= TOTAL_Q
        ? "Ajoyib! Siz so'z ustasisiz! 🏆"
        : score >= 7
        ? "Juda yaxshi! 💪"
        : "Davom eting! Mashq muvaffaqiyat kaliti! 📚";
    container.innerHTML = "";
    showResultsModal({
      emoji: "🔡",
      title: "So'zni Tartiblash yakunlandi!",
      score,
      total: TOTAL_Q,
      message: msg,
      onRestart: startGame,
    });
  }

  document
    .getElementById("game4-restart")
    ?.addEventListener("click", startGame);
  startGame();
}

/* ─────────────────────────────────────────────────────────────
   GAME 5 — SHAKL MOSLASHTIRISH  (Shape Matching)  ·  1-sinf
   ───────────────────────────────────────────────────────────── */
function initGame5() {
  const TOTAL_Q = 10;
  const SHAPES = [
    { emoji: "⭕", name: "Doira", wrong: ["Kvadrat", "Uchburchak", "Yulduz"] },
    { emoji: "⬜", name: "Kvadrat", wrong: ["Doira", "Uchburchak", "Yurak"] },
    { emoji: "🔺", name: "Uchburchak", wrong: ["Doira", "Kvadrat", "Yulduz"] },
    { emoji: "⭐", name: "Yulduz", wrong: ["Doira", "Uchburchak", "Kvadrat"] },
    { emoji: "❤️", name: "Yurak", wrong: ["Doira", "Yulduz", "Kvadrat"] },
    { emoji: "🔷", name: "Romb", wrong: ["Kvadrat", "Yulduz", "Doira"] },
    { emoji: "🔶", name: "Romb", wrong: ["Yulduz", "Kvadrat", "Uchburchak"] },
    { emoji: "🟣", name: "Doira", wrong: ["Kvadrat", "Romb", "Yulduz"] },
    { emoji: "🔻", name: "Uchburchak", wrong: ["Yurak", "Romb", "Doira"] },
    { emoji: "💛", name: "Yurak", wrong: ["Doira", "Kvadrat", "Romb"] },
  ];

  const container = document.getElementById("game5-area");
  if (!container) return;

  let questions, qIndex, score, answered;

  function startGame() {
    questions = shuffle(SHAPES).slice(0, TOTAL_Q);
    qIndex = score = 0;
    answered = false;
    render();
  }

  function render() {
    if (qIndex >= TOTAL_Q) {
      endGame();
      return;
    }
    const q = questions[qIndex];
    const opts = shuffle([q.name, ...q.wrong]);

    container.innerHTML = `
      ${buildHeader(qIndex, TOTAL_Q, score, "g5-score")}
      <p class="mg-instruction">Bu qanday shakl? 🔍</p>
      <div class="mg-shape-display">${q.emoji}</div>
      <div class="mg-choices-grid mg-choices-grid--2x2">
        ${opts
          .map(
            (o) =>
              `<button class="mg-choice-btn mg-choice-btn--text" data-val="${o}">${o}</button>`
          )
          .join("")}
      </div>
      <div class="mg-feedback" id="g5-fb"></div>`;

    answered = false;
    container
      .querySelectorAll(".mg-choice-btn")
      .forEach((btn) =>
        btn.addEventListener("click", () => handleAnswer(btn, q.name))
      );
  }

  function handleAnswer(btn, correct) {
    if (answered) return;
    answered = true;
    const ok = btn.dataset.val === correct;
    if (ok) {
      score++;
      btn.classList.add("mg-correct");
      updateScore("g5-score", score);
      document.getElementById(
        "g5-fb"
      ).innerHTML = `<span class="mg-feedback--ok">🎉 To'g'ri! Barakalla!</span>`;
      launchConfetti(18);
    } else {
      btn.classList.add("mg-wrong");
      container.querySelectorAll(".mg-choice-btn").forEach((b) => {
        if (b.dataset.val === correct) b.classList.add("mg-correct");
      });
      document.getElementById(
        "g5-fb"
      ).innerHTML = `<span class="mg-feedback--err">😊 Bu "${correct}"!</span>`;
    }
    setTimeout(() => {
      qIndex++;
      render();
    }, 1100);
  }

  function endGame() {
    const msg =
      score >= TOTAL_Q
        ? "Zo'r! Barcha shakllarni bildingiz! 🏆"
        : score >= 7
        ? "Juda yaxshi! 💪"
        : "Davom eting, mashq qiling! 📚";
    container.innerHTML = "";
    showResultsModal({
      emoji: "🔷",
      title: "Shakl Moslashtirish yakunlandi!",
      score,
      total: TOTAL_Q,
      message: msg,
      onRestart: startGame,
    });
  }

  document
    .getElementById("game5-restart")
    ?.addEventListener("click", startGame);
  startGame();
}

/* ─────────────────────────────────────────────────────────────
   GAME 6 — RANG TANISH  (Color Recognition)  ·  2-sinf
   ───────────────────────────────────────────────────────────── */
function initGame6() {
  const TOTAL_Q = 10;
  const COLORS = [
    { name: "Qizil", hex: "#E53935", wrong: ["Ko'k", "Yashil", "Sariq"] },
    { name: "Ko'k", hex: "#1E88E5", wrong: ["Qizil", "Yashil", "Binafsha"] },
    { name: "Yashil", hex: "#43A047", wrong: ["Qizil", "Ko'k", "Sariq"] },
    { name: "Sariq", hex: "#FDD835", wrong: ["Qizil", "Ko'k", "To'q sariq"] },
    {
      name: "To'q sariq",
      hex: "#FB8C00",
      wrong: ["Sariq", "Qizil", "Jigarrang"],
    },
    { name: "Binafsha", hex: "#8E24AA", wrong: ["Ko'k", "Qizil", "Pushti"] },
    {
      name: "Pushti",
      hex: "#E91E63",
      wrong: ["Qizil", "Binafsha", "To'q sariq"],
    },
    { name: "Jigarrang", hex: "#6D4C41", wrong: ["Qora", "Ko'k", "Yashil"] },
    { name: "Qora", hex: "#212121", wrong: ["Jigarrang", "Ko'k", "Binafsha"] },
    { name: "Oq", hex: "#F5F5F5", wrong: ["Kulrang", "Sariq", "Ko'k"] },
    { name: "Kulrang", hex: "#757575", wrong: ["Qora", "Ko'k", "Jigarrang"] },
    { name: "Moviy", hex: "#00ACC1", wrong: ["Ko'k", "Yashil", "Binafsha"] },
  ];

  const container = document.getElementById("game6-area");
  if (!container) return;

  let questions, qIndex, score, answered;

  function startGame() {
    questions = shuffle(COLORS).slice(0, TOTAL_Q);
    qIndex = score = 0;
    answered = false;
    render();
  }

  function render() {
    if (qIndex >= TOTAL_Q) {
      endGame();
      return;
    }
    const q = questions[qIndex];
    const opts = shuffle([q.name, ...q.wrong.slice(0, 3)]);

    container.innerHTML = `
      ${buildHeader(qIndex, TOTAL_Q, score, "g6-score")}
      <p class="mg-instruction">Bu qanday rang? 🎨</p>
      <div class="mg-color-block" style="background:${q.hex};${
      q.hex === "#F5F5F5" ? "border:3px solid #ccc;" : ""
    }"></div>
      <div class="mg-choices-grid mg-choices-grid--2x2">
        ${opts
          .map(
            (o) =>
              `<button class="mg-choice-btn mg-choice-btn--text" data-val="${o}">${o}</button>`
          )
          .join("")}
      </div>
      <div class="mg-feedback" id="g6-fb"></div>`;

    answered = false;
    container
      .querySelectorAll(".mg-choice-btn")
      .forEach((btn) =>
        btn.addEventListener("click", () => handleAnswer(btn, q.name))
      );
  }

  function handleAnswer(btn, correct) {
    if (answered) return;
    answered = true;
    const ok = btn.dataset.val === correct;
    if (ok) {
      score++;
      btn.classList.add("mg-correct");
      updateScore("g6-score", score);
      document.getElementById(
        "g6-fb"
      ).innerHTML = `<span class="mg-feedback--ok">🎉 Ajoyib! Bu ${correct}!</span>`;
      launchConfetti(18);
    } else {
      btn.classList.add("mg-wrong");
      container.querySelectorAll(".mg-choice-btn").forEach((b) => {
        if (b.dataset.val === correct) b.classList.add("mg-correct");
      });
      document.getElementById(
        "g6-fb"
      ).innerHTML = `<span class="mg-feedback--err">😊 Bu rang "${correct}"!</span>`;
    }
    setTimeout(() => {
      qIndex++;
      render();
    }, 1100);
  }

  function endGame() {
    const msg =
      score >= TOTAL_Q
        ? "Zo'r! Barcha ranglarni bildingiz! 🏆"
        : score >= 7
        ? "Juda yaxshi! 💪"
        : "Davom eting, ranglarni o'rganing! 📚";
    container.innerHTML = "";
    showResultsModal({
      emoji: "🎨",
      title: "Rang Tanish yakunlandi!",
      score,
      total: TOTAL_Q,
      message: msg,
      onRestart: startGame,
    });
  }

  document
    .getElementById("game6-restart")
    ?.addEventListener("click", startGame);
  startGame();
}

/* ─────────────────────────────────────────────────────────────
   GAME 7 — KO'PAYTIRISH SINOVI  (Multiplication Challenge)  ·  3-sinf
   Has a Start button — 30-second timer only begins after click.
   ───────────────────────────────────────────────────────────── */
function initGame7() {
  const TOTAL_Q = 10;
  const GAME_TIME = 30; // seconds for the whole game (one big timer)
  const container = document.getElementById("game7-area");
  if (!container) return;

  let questions, qIndex, score, answered, timerInterval, timeLeft;

  function genQuestion() {
    const a = Math.floor(Math.random() * 9) + 2; // 2-10
    const b = Math.floor(Math.random() * 9) + 2; // 2-10
    const correct = a * b;
    const wrongs = new Set();
    while (wrongs.size < 3) {
      const delta =
        (Math.floor(Math.random() * 4) + 1) * (Math.random() < 0.5 ? 1 : -1);
      const w = correct + delta;
      if (w > 0 && w !== correct) wrongs.add(w);
    }
    return { a, b, correct, opts: shuffle([correct, ...wrongs]) };
  }

  function showStart() {
    clearInterval(timerInterval);
    showStartScreen(container, {
      emoji: "✖️",
      title: "Ko'paytirish Sinovi",
      description:
        "10 ta ko'paytirish masalasi.<br><b>30 soniya</b> ichida imkon qadar ko'p javob bering.<br>Har to'g'ri javob — 1 ball!",
      btnLabel: "▶️ O'yinni boshlash",
      color: "var(--mint)",
    }).then(startGame);
  }

  function startGame() {
    questions = Array.from({ length: TOTAL_Q }, genQuestion);
    qIndex = score = 0;
    answered = false;
    clearInterval(timerInterval);
    timeLeft = GAME_TIME;
    render();
    startCountdown();
  }

  function startCountdown() {
    updateCountdownEl();
    timerInterval = setInterval(() => {
      timeLeft--;
      updateCountdownEl();
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        forceEnd();
      }
    }, 1000);
  }

  function updateCountdownEl() {
    const el = document.getElementById("g7-timer");
    if (!el) return;
    el.textContent = `⏱ ${timeLeft}s`;
    el.className = "mg-timer-pill" + (timeLeft <= 8 ? " mg-timer-urgent" : "");
  }

  function render() {
    if (qIndex >= TOTAL_Q) {
      clearInterval(timerInterval);
      endGame();
      return;
    }
    const q = questions[qIndex];

    container.innerHTML = `
      ${buildHeader(qIndex, TOTAL_Q, score, "g7-score")}
      <div class="mg-timer-row"><div class="mg-timer-pill" id="g7-timer">⏱ ${timeLeft}s</div></div>
      <p class="mg-instruction">Natijani toping! ✖️</p>
      <div class="mg-math-expr">${q.a} × ${
      q.b
    } = <span class="mg-math-q">?</span></div>
      <div class="mg-choices-grid mg-choices-grid--2x2">
        ${q.opts
          .map(
            (o) =>
              `<button class="mg-choice-btn mg-choice-btn--num" data-val="${o}">${o}</button>`
          )
          .join("")}
      </div>
      <div class="mg-feedback" id="g7-fb"></div>`;

    answered = false;
    container
      .querySelectorAll(".mg-choice-btn")
      .forEach((btn) =>
        btn.addEventListener("click", () => handleAnswer(btn, q.correct))
      );
  }

  function handleAnswer(btn, correct) {
    if (answered) return;
    answered = true;
    const ok = parseInt(btn.dataset.val) === correct;
    if (ok) {
      score++;
      btn.classList.add("mg-correct");
      updateScore("g7-score", score);
      document.getElementById(
        "g7-fb"
      ).innerHTML = `<span class="mg-feedback--ok">🎉 To'g'ri! +1 ball!</span>`;
      launchConfetti(14);
    } else {
      btn.classList.add("mg-wrong");
      container.querySelectorAll(".mg-choice-btn").forEach((b) => {
        if (parseInt(b.dataset.val) === correct) b.classList.add("mg-correct");
      });
      document.getElementById(
        "g7-fb"
      ).innerHTML = `<span class="mg-feedback--err">😊 To'g'ri javob: ${correct}</span>`;
    }
    setTimeout(() => {
      qIndex++;
      render();
    }, 1000);
  }

  function forceEnd() {
    // time ran out before all questions answered
    answered = true; // stop further clicks
    endGame();
  }

  function endGame() {
    clearInterval(timerInterval);
    const msg =
      score >= TOTAL_Q
        ? "Mukammal! Ko'paytirish ustasi! 🏆"
        : score >= 7
        ? "Juda zo'r natija! 💪"
        : "Davom eting, jadvallarni o'rganing! 📚";
    container.innerHTML = "";
    showResultsModal({
      emoji: "✖️",
      title: "Ko'paytirish Sinovi yakunlandi!",
      score,
      total: TOTAL_Q,
      message: msg,
      onRestart: showStart,
    });
  }

  document.getElementById("game7-restart")?.addEventListener("click", () => {
    clearInterval(timerInterval);
    showStart();
  });

  showStart(); // idle until button click
}

/* ─────────────────────────────────────────────────────────────
   GAME 8 — XOTIRA KARTALAR  (Memory Card Game)  ·  4-sinf
   ───────────────────────────────────────────────────────────── */
function initGame8() {
  const container = document.getElementById("game8-area");
  if (!container) return;

  /* 8 pairs = 16 cards */
  const PAIRS = [
    { emoji: "📚", label: "Kitob" },
    { emoji: "✏️", label: "Qalam" },
    { emoji: "📓", label: "Daftar" },
    { emoji: "🏫", label: "Maktab" },
    { emoji: "👨‍🏫", label: "Ustoz" },
    { emoji: "📐", label: "Chizg'ich" },
    { emoji: "🎒", label: "Portfel" },
    { emoji: "📝", label: "Imtihon" },
  ];

  let cards, flipped, matched, moves, startTime, timerInterval;

  function startGame() {
    clearInterval(timerInterval);
    // Create 16 cards (each pair twice)
    const deck = shuffle(
      [...PAIRS, ...PAIRS].map((p, idx) => ({ ...p, id: idx }))
    );
    cards = deck;
    flipped = [];
    matched = new Set();
    moves = 0;
    startTime = Date.now();
    renderBoard();
    startClock();
  }

  function startClock() {
    const el = () => document.getElementById("g8-timer");
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      const sec = Math.floor((Date.now() - startTime) / 1000);
      const m = String(Math.floor(sec / 60)).padStart(2, "0");
      const s = String(sec % 60).padStart(2, "0");
      if (el()) el().textContent = `⏱ ${m}:${s}`;
    }, 500);
  }

  function renderBoard() {
    container.innerHTML = `
      <div class="mg-mem-header">
        <div class="mg-mem-stat">🔄 Harakatlar: <b id="g8-moves">0</b></div>
        <div class="mg-mem-stat">⏱ Vaqt: <b id="g8-timer">00:00</b></div>
      </div>
      <p class="mg-instruction">Juft kartalarni toping! 🃏</p>
      <div class="mg-mem-grid" id="g8-grid">
        ${cards
          .map(
            (c, i) => `
          <button class="mg-mem-card" data-idx="${i}" data-label="${c.label}" aria-label="${c.label}">
            <span class="mg-mem-card__back">❓</span>
            <span class="mg-mem-card__front">${c.emoji}</span>
          </button>`
          )
          .join("")}
      </div>`;

    container
      .querySelectorAll(".mg-mem-card")
      .forEach((btn) => btn.addEventListener("click", () => flipCard(btn)));
  }

  function flipCard(btn) {
    const idx = parseInt(btn.dataset.idx);
    if (flipped.length === 2) return; // waiting for hide
    if (matched.has(idx)) return; // already matched
    if (flipped.some((f) => f.idx === idx)) return; // already flipped

    btn.classList.add("mg-mem-card--flipped");
    flipped.push({ idx, label: btn.dataset.label, btn });

    if (flipped.length === 2) {
      moves++;
      document.getElementById("g8-moves").textContent = moves;
      checkMatch();
    }
  }

  function checkMatch() {
    const [a, b] = flipped;
    if (a.label === b.label) {
      // Match!
      [a, b].forEach((c) => {
        c.btn.classList.add("mg-mem-card--matched");
        matched.add(c.idx);
      });
      flipped = [];
      launchConfetti(12);
      if (matched.size === cards.length) {
        setTimeout(endGame, 500);
      }
    } else {
      // No match — flip back after delay
      setTimeout(() => {
        [a, b].forEach((c) => c.btn.classList.remove("mg-mem-card--flipped"));
        flipped = [];
      }, 900);
    }
  }

  function endGame() {
    clearInterval(timerInterval);
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    const m = String(Math.floor(elapsed / 60)).padStart(2, "0");
    const s = String(elapsed % 60).padStart(2, "0");
    const perfect = moves <= PAIRS.length + 2;
    const msg = perfect
      ? "Ajoyib xotira! Siz dahosiz! 🏆"
      : moves <= PAIRS.length * 2
      ? "Juda yaxshi! 💪"
      : "Mashq qiling, xotirangiz kuchayadi! 📚";

    container.innerHTML = "";
    showResultsModal({
      emoji: "🃏",
      title: "Xotira Kartalar yakunlandi!",
      score: PAIRS.length,
      total: PAIRS.length,
      message: msg,
      extraInfo: `⏱ Vaqt: ${m}:${s} &nbsp;|&nbsp; 🔄 Harakatlar: ${moves}`,
      onRestart: startGame,
    });
    launchConfetti(40);
  }

  document
    .getElementById("game8-restart")
    ?.addEventListener("click", startGame);
  startGame();
}

/* ─────────────────────────────────────────────────────────────
   BOOT — DOMContentLoaded
   ───────────────────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  initGame1(); // 1-sinf: Harf Moslashtirish
  initGame2(); // 2-sinf: Raqamlar Solishtirish
  initGame3(); // 3-sinf: Tezkor Matematika  (start-screen)
  initGame4(); // 4-sinf: So'zni Tartiblash
  initGame5(); // 1-sinf: Shakl Moslashtirish
  initGame6(); // 2-sinf: Rang Tanish
  initGame7(); // 3-sinf: Ko'paytirish Sinovi (start-screen)
  initGame8(); // 4-sinf: Xotira Kartalar
});
