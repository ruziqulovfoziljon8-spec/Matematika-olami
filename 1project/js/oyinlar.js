/* Matematika olami — bilim o'yinlari (oddiy JavaScript, kutubxonasiz)
   Savollar kitobdagi topshiriqlar asosida. Savol qo'shish: GRADES ichidagi massivga qator qo'shing.
   Uslublar style.css dagi "oy-" klasslaridan olinadi. */
(function () {
  "use strict";
  var C = function (q, v, a) {
    return { q: q, v: v, a: a, w: [].slice.call(arguments, 3) };
  };
  var T = function (q, a) {
    return { q: q, a: a };
  };

  /* ===================== MA'LUMOTLAR ===================== */
  var GRADES = {
    1: {
      name: "1-sinf",
      c1: "#4a8bff",
      c2: "#7c4dff",
      emoji: "1️⃣",
      games: [
        {
          id: "g1-1",
          title: "Naqshni davom ettir",
          sub: "Qonuniyatni top",
          icon: "🧩",
          kind: "choice",
          qs: [
            C(
              "Keyingisi qaysi? (stikerlar o'rami)",
              "⭐ 💥 😀 ⭕ ⭐ 💥 😀 ?",
              "⭕",
              "⭐",
              "💥",
              "😀"
            ),
            C("Keyingisi qaysi?", "🔴 🔵 🔴 🔵 🔴 ?", "🔵", "🔴", "🟡", "🟢"),
            C("Keyingisi qaysi?", "🍎 🍎 🍌 🍎 🍎 ?", "🍌", "🍎", "🍇", "🍐"),
            C("Keyingi son qaysi?", "1, 2, 3, 1, 2, ?", "3", "1", "2", "4"),
            C("Keyingi son qaysi?", "2, 4, 6, 8, ?", "10", "9", "12", "7"),
            C("Keyingisi qaysi?", "🔺 ⬛ 🔺 ⬛ ?", "🔺", "⬛", "⚪", "⭐"),
            C("Keyingisi qaysi?", "⭐ 😀 ⭐ 😀 ⭐ ?", "😀", "⭐", "⭕", "💥"),
            C("Keyingi son qaysi?", "5, 10, 15, ?", "20", "16", "25", "18"),
            C("Keyingisi qaysi?", "🔵 🔵 🟡 🔵 🔵 ?", "🟡", "🔵", "🔴", "🟢"),
            C(
              "Keyingi son qaysi? (kvadrat sonlar)",
              "1, 4, 9, ?",
              "16",
              "12",
              "14",
              "10"
            ),
          ],
        },
        {
          id: "g1-2",
          title: "Sanab qo'shamiz",
          sub: "Qo'shish va ayirish",
          icon: "🍎",
          kind: "choice",
          qs: [
            C("Hammasi nechta?", "🍎🍎🍎 + 🍎🍎", "5", "4", "6", "3"),
            C("Hisoblang: 2 + 3 = ?", "➕", "5", "4", "6", "23"),
            C("Hisoblang: 7 − 4 = ?", "➖", "3", "2", "4", "11"),
            C(
              "4 ta banan bor edi, 1 tasini yedik. Nechta qoldi?",
              "🍌🍌🍌🍌",
              "3",
              "2",
              "4",
              "5"
            ),
            C("Hisoblang: 6 + 3 = ?", "➕", "9", "8", "10", "7"),
            C("Hisoblang: 10 − 5 = ?", "➖", "5", "4", "6", "15"),
            C("Hisoblang: 4 + 4 = ?", "➕", "8", "7", "9", "6"),
            C("Hisoblang: 8 − 3 = ?", "➖", "5", "4", "6", "11"),
            C("Bir qo'lda nechta barmoq bor?", "🖐️", "5", "4", "10", "6"),
            C("Hisoblang: 9 − 4 = ?", "➖", "5", "6", "4", "13"),
          ],
        },
        {
          id: "g1-3",
          title: "Mantiq sinovi",
          sub: "Sababini top",
          icon: "🔎",
          kind: "choice",
          qs: [
            C(
              "Diyor yashil, Bekzod ko'k futbolka kiygan. Ranglar: qizil, ko'k, yashil, sariq. Qolgan ranglar?",
              "👕",
              "Qizil va sariq",
              "Yashil va ko'k",
              "Ko'k va sariq",
              "Yashil va qizil"
            ),
            C(
              "Qolgan ranglar: qizil va sariq. Kamol sariq kiymagan. Kamol qaysi rangda?",
              "👕",
              "Qizil",
              "Sariq",
              "Yashil",
              "Ko'k"
            ),
            C(
              "Bekzod — ko'k, Diyor — yashil, Kamol — qizil. Ali qaysi rangda?",
              "👕",
              "Sariq",
              "Qizil",
              "Yashil",
              "Ko'k"
            ),
            C(
              "3 quti: «Faqat olma», «Faqat banan», «Olma va banan». Hamma yozuv noto'g'ri. «Olma va banan» qutidan olma chiqdi. Unda nima bor?",
              "📦",
              "Faqat olma",
              "Faqat banan",
              "Olma va banan",
              "Bo'sh"
            ),
            C(
              "Shu holatda «Faqat banan» yozuvli qutida nima bor?",
              "📦",
              "Olma va banan",
              "Faqat banan",
              "Faqat olma",
              "Bo'sh"
            ),
            C(
              "Shu holatda «Faqat olma» yozuvli qutida nima bor?",
              "📦",
              "Faqat banan",
              "Faqat olma",
              "Olma va banan",
              "Bo'sh"
            ),
            C(
              "3 chiroq, 3 tugma. 1-tugmani yoqib, o'chirdik. 2-tugmani yoqib xonaga kirdik. Issiq, lekin o'chiq chiroq qaysi tugmaniki?",
              "💡",
              "1-tugmaniki",
              "2-tugmaniki",
              "3-tugmaniki",
              "Bilib bo'lmaydi"
            ),
            C(
              "Xuddi shu holatda sovuq va o'chiq chiroq qaysi tugmaniki?",
              "💡",
              "3-tugmaniki",
              "1-tugmaniki",
              "2-tugmaniki",
              "Bilib bo'lmaydi"
            ),
            C(
              "Ahmadda 3 litrlik va 5 litrlik idish bor. 4 litr suvni o'lchash mumkinmi?",
              "🫗",
              "Ha, mumkin",
              "Yo'q, mumkin emas",
              "Faqat 3 litr",
              "Faqat 5 litr"
            ),
            C(
              "Bobur suzishni yoqtiradi. U qaysi sport bilan shug'ullanadi?",
              "🏊",
              "Suzish",
              "Futbol",
              "Basketbol",
              "Yengil atletika"
            ),
          ],
        },
      ],
    },
    2: {
      name: "2-sinf",
      c1: "#ff4fa3",
      c2: "#c04dff",
      emoji: "2️⃣",
      games: [
        {
          id: "g2-1",
          title: "Sonlarni solishtirish",
          sub: "Katta, kichik yoki teng",
          icon: "🔢",
          kind: "choice",
          qs: [
            C("To'g'ri belgini tanlang!", "246 ? 256", "<", ">", "="),
            C("To'g'ri belgini tanlang!", "35 ? 92", "<", ">", "="),
            C("To'g'ri belgini tanlang!", "48 + 36 ? 80", ">", "<", "="),
            C("To'g'ri belgini tanlang!", "4 × 5 ? 20", "=", "<", ">"),
            C("To'g'ri belgini tanlang!", "60 ÷ 6 ? 10", "=", "<", ">"),
            C("To'g'ri belgini tanlang!", "75 ? 57", ">", "<", "="),
            C("To'g'ri belgini tanlang!", "125 ? 152", "<", ">", "="),
            C("To'g'ri belgini tanlang!", "100 ? 99", ">", "<", "="),
            C("To'g'ri belgini tanlang!", "36 ÷ 6 ? 7", "<", ">", "="),
            C("To'g'ri belgini tanlang!", "12 + 8 ? 20", "=", "<", ">"),
          ],
        },
        {
          id: "g2-2",
          title: "4 ga ko'paytirish",
          sub: "Jadvalni mustahkamla",
          icon: "✖️",
          kind: "choice",
          qs: [
            C("4 × 3 = ?", "", "12", "7", "16", "9"),
            C("4 × 5 = ?", "", "20", "9", "25", "24"),
            C("4 × 7 = ?", "", "28", "24", "32", "21"),
            C("4 × 2 = ?", "", "8", "6", "12", "4"),
            C("4 × 9 = ?", "", "36", "32", "40", "13"),
            C("4 × 4 = ?", "", "16", "8", "12", "20"),
            C("4 × 10 = ?", "", "40", "14", "44", "400"),
            C("4 × 6 = ?", "", "24", "20", "28", "10"),
            C("4 × 8 = ?", "", "32", "28", "36", "12"),
            C("4 × 12 = ?", "", "48", "44", "16", "52"),
          ],
        },
        {
          id: "g2-3",
          title: "Pitsa kasrlari",
          sub: "Bo'laklar bilan hisobla",
          icon: "🍕",
          kind: "choice",
          qs: [
            C(
              "Ali pitsaning 4/8 qismini, Vali 2/8 qismini yedi. Qancha qoldi?",
              "🍕",
              "2/8",
              "6/8",
              "4/8",
              "1/8"
            ),
            C("Hisoblang: 7/8 − 3/8", "➖", "4/8", "4/0", "10/8", "3/8"),
            C("Hisoblang: 9/10 − 4/10", "➖", "5/10", "5/0", "13/10", "4/10"),
            C("Hisoblang: 6/7 − 2/7", "➖", "4/7", "4/0", "8/7", "3/7"),
            C("Hisoblang: 3/5 + 1/5", "➕", "4/5", "4/10", "2/5", "3/10"),
            C("Hisoblang: 4/9 + 2/9", "➕", "6/9", "6/18", "2/9", "8/9"),
            C("Hisoblang: 5/7 + 1/7", "➕", "6/7", "6/14", "4/7", "5/14"),
            C(
              "Lola pitsaning 2/4 qismini, Nodir 1/4 qismini yedi. Jami qancha?",
              "🍕",
              "3/4",
              "3/8",
              "1/4",
              "2/4"
            ),
            C(
              "Tort 8 bo'lak. 3 bola 2/8, 3/8 va 1/8 qismini yedi. Qancha qoldi?",
              "🍰",
              "2/8",
              "6/8",
              "1/8",
              "3/8"
            ),
            C("Hisoblang: 5/5 − 3/5", "➖", "2/5", "2/0", "8/5", "3/5"),
          ],
        },
      ],
    },
    3: {
      name: "3-sinf",
      c1: "#1fa38c",
      c2: "#3a8bd9",
      emoji: "3️⃣",
      games: [
        {
          id: "g3-1",
          title: "Tezkor matematika",
          sub: "Har savolga 15 soniya",
          icon: "⚡",
          kind: "typed",
          desc: "10 ta qo'shish va ayirish masalasi. Har savol uchun 15 soniya beriladi. Tezroq javob bersangiz — ko'proq ball!",
          perQ: 15,
          qs: [
            T("48 + 36 = ?", 84),
            T("75 + 48 + 25 = ?", 148),
            T("140 − 80 = ?", 60),
            T("125 + 37 = ?", 162),
            T("248 − 96 = ?", 152),
            T("230 − 149 = ?", 81),
            T("96 + 8 = ?", 104),
            T("126 − 38 = ?", 88),
            T("864 − 96 = ?", 768),
            T("50 + 70 + 90 = ?", 210),
          ],
        },
        {
          id: "g3-2",
          title: "Ko'paytirish sinovi",
          sub: "30 soniyada nechta?",
          icon: "✖️",
          kind: "typed",
          desc: "10 ta ko'paytirish masalasi. 30 soniya ichida imkon qadar ko'p javob bering. Har to'g'ri javob — 1 ball!",
          total: 30,
          qs: [
            T("4 × 7 = ?", 28),
            T("9 × 4 = ?", 36),
            T("15 × 3 = ?", 45),
            T("3 × 9 = ?", 27),
            T("7 × 6 = ?", 42),
            T("8 × 6 = ?", 48),
            T("4 × 12 = ?", 48),
            T("5 × 8 = ?", 40),
            T("6 × 6 = ?", 36),
            T("64 × 3 = ?", 192),
          ],
        },
        {
          id: "g3-3",
          title: "O'lchov ustasi",
          sub: "Birliklar, soat, massa",
          icon: "📏",
          kind: "choice",
          qs: [
            C(
              "1 kilogramm necha gramm?",
              "⚖️",
              "1000 g",
              "100 g",
              "10 g",
              "10 000 g"
            ),
            C(
              "1 litr necha millilitr?",
              "🥛",
              "1000 ml",
              "100 ml",
              "10 ml",
              "500 ml"
            ),
            C(
              "1 metr necha millimetr?",
              "📏",
              "1000 mm",
              "100 mm",
              "10 mm",
              "10 000 mm"
            ),
            C(
              "Hisoblang: (2 × 3 g) + 480 g",
              "⚖️",
              "486 g",
              "483 g",
              "468 g",
              "486 kg"
            ),
            C(
              "3 m 45 mm = ? mm",
              "📏",
              "3045 mm",
              "345 mm",
              "3450 mm",
              "30 045 mm"
            ),
            C(
              "Toshkentdan Xivagacha masofani qaysi birlikda ifodalash qulay?",
              "🚗",
              "Kilometr",
              "Santimetr",
              "Millimetr",
              "Gramm"
            ),
            C(
              "Futbol maydonining o'lchamini qaysi birlikda o'lchaymiz?",
              "⚽",
              "Metr",
              "Millimetr",
              "Kilometr",
              "Litr"
            ),
            C(
              "Daftar uzunligini qaysi birlikda o'lchaymiz?",
              "📒",
              "Santimetr",
              "Kilometr",
              "Kilogramm",
              "Litr"
            ),
            C(
              "Soat mili bir marta to'liq aylanganda nechta katta chiziqchadan o'tadi?",
              "🕒",
              "12",
              "60",
              "24",
              "10"
            ),
            C(
              "1 litr sharbatdan 3 ta 250 ml li stakan to'ldirildi. Necha ml qoldi?",
              "🧃",
              "250 ml",
              "750 ml",
              "500 ml",
              "0 ml"
            ),
          ],
        },
      ],
    },
    4: {
      name: "4-sinf",
      c1: "#ff9a5a",
      c2: "#ff4fa3",
      emoji: "4️⃣",
      games: [
        {
          id: "g4-1",
          title: "Masalani yech",
          sub: "TIMSS uslubidagi masalalar",
          icon: "🧠",
          kind: "choice",
          qs: [
            C(
              "Uzunligi 9 sm, eni 6 sm bo'lgan to'g'ri to'rtburchakning perimetri?",
              "📐",
              "30 sm",
              "15 sm",
              "54 sm",
              "24 sm"
            ),
            C("125 ÷ 5 = ?", "➗", "25", "20", "35", "15"),
            C(
              "Bog'da 96 tup daraxt 4 qatorga teng taqsimlandi. Har qatorda nechta?",
              "🌳",
              "24",
              "20",
              "26",
              "32"
            ),
            C(
              "Quti: 5 sm × 8 sm × 4 sm. Hajmi qancha?",
              "📦",
              "160 sm³",
              "17 sm³",
              "80 sm³",
              "200 sm³"
            ),
            C(
              "3 guruh daraxt ekdi: 1-guruh 24 ta, 2-guruh 8 ta kam, 3-guruh esa ikkalasining yarmicha. Jami?",
              "🌱",
              "60",
              "64",
              "48",
              "56"
            ),
            C(
              "Ikki velosipedchi qarama-qarshi yo'lga chiqdi: 12 km/soat va 15 km/soat. Oraliq 54 km. Necha soatda uchrashadi?",
              "🚴",
              "2 soat",
              "3 soat",
              "4 soat",
              "1 soat"
            ),
            C(
              "Oila 3 kun yo'lda: 240 km, keyin 60 km kam, so'ng 80 km ko'p. Jami necha km?",
              "🚗",
              "680 km",
              "620 km",
              "500 km",
              "740 km"
            ),
            C(
              "Erkak 50 so'mga ot sotib oldi, 70 ga sotdi, 70 ga qaytib oldi, 90 ga sotdi. Foyda yoki zarar?",
              "🐴",
              "40 so'm foyda",
              "20 so'm foyda",
              "40 so'm zarar",
              "Foyda ham zarar ham yo'q"
            ),
            C(
              "1-javonda 126 kitob, 2-javonda 38 ta kam. 2-javonda nechta kitob?",
              "📚",
              "88",
              "164",
              "78",
              "98"
            ),
            C(
              "Kitob 18 000 so'm. 3 ta olib, 10 000 so'm chegirma qilinsa, to'lov?",
              "🧾",
              "44 000 so'm",
              "54 000 so'm",
              "8 000 so'm",
              "64 000 so'm"
            ),
          ],
        },
        {
          id: "g4-2",
          title: "Xotira: misol va javob",
          sub: "Juftlarni top",
          icon: "🃏",
          kind: "memory",
          pairs: [
            ["4 × 3", "12"],
            ["9 × 4", "36"],
            ["125 ÷ 5", "25"],
            ["3/8 + 2/8", "5/8"],
            ["12 × 8", "96"],
            ["60 ÷ 6", "10"],
            ["48 + 36", "84"],
            ["140 − 80", "60"],
          ],
        },
        {
          id: "g4-3",
          title: "Tenglama ustasi",
          sub: "Noma'lumni top",
          icon: "🧮",
          kind: "typed",
          desc: "10 ta tenglama va masala. Har biriga 30 soniya. Noma'lum sonni toping!",
          perQ: 30,
          qs: [
            T("x + 35 = 80.   x = ?", 45),
            T("z − 18 = 27.   z = ?", 45),
            T("2x + 37 = 89.   x = ?", 26),
            T("3x − 14 = 67.   x = ?", 27),
            T("5(x − 3) = 60.   x = ?", 15),
            T("x ÷ 4 + 15 = 28.   x = ?", 52),
            T("Sonning 3 baravaridan 18 ayirib, 25 qo'shsak 100. Son?", 31),
            T(
              "Ikki son yig'indisi 56, biri ikkinchisidan 8 ga katta. Katta son?",
              32
            ),
            T("Uch ketma-ket natural son yig'indisi 192. Eng kichigi?", 63),
            T("Perimetri 80 sm, eni uzunligidan 6 sm kam. Uzunligi (sm)?", 23),
          ],
        },
      ],
    },
  };

  /* ===================== YORDAMCHI ===================== */
  function $(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function shuffle(a) {
    var r = a.slice(),
      i,
      j,
      t;
    for (i = r.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      t = r[i];
      r[i] = r[j];
      r[j] = t;
    }
    return r;
  }
  function bar(parts) {
    var b = $("div", "oy-bar");
    parts.forEach(function (p) {
      b.appendChild(p);
    });
    return b;
  }
  function showResult(box, score, total, again) {
    box.innerHTML = "";
    var stars =
      score >= total * 0.9 ? 3 : score >= total * 0.6 ? 2 : score > 0 ? 1 : 0;
    var msg =
      stars === 3
        ? "Ajoyib natija! Siz haqiqiy matematikasiz."
        : stars >= 1
        ? "Yaxshi! Yana bir urinib ko'ring."
        : "Hech narsa emas — qaytadan urinib ko'ring.";
    var c = $("div", "oy-c");
    c.appendChild(
      $("div", "oy-stars", stars ? new Array(stars + 1).join("⭐") : "💪")
    );
    c.appendChild($("h3", "oy-h3", score + " / " + total + " to'g'ri"));
    c.appendChild($("p", "oy-mut", msg));
    var b = $("button", "oy-btn", "🔄 Qayta o'ynash");
    b.type = "button";
    b.onclick = again;
    c.appendChild(b);
    box.appendChild(c);
  }

  /* ===================== VARIANTLI O'YIN ===================== */
  function choiceGame(box, g) {
    var deck, i, score, busy, timer;
    function start() {
      clearTimeout(timer);
      deck = shuffle(g.qs);
      i = 0;
      score = 0;
      busy = false;
      draw();
    }
    function draw() {
      box.innerHTML = "";
      if (i >= deck.length) {
        showResult(box, score, deck.length, start);
        return;
      }
      var q = deck[i];
      var tr = $("div", "oy-track"),
        f = $("div");
      f.style.width = (i / deck.length) * 100 + "%";
      tr.appendChild(f);
      box.appendChild(
        bar([
          tr,
          $("span", "oy-cnt", i + 1 + "/" + deck.length),
          $("span", "oy-chip", "⭐ " + score),
        ])
      );
      box.appendChild($("p", "oy-ask", q.q));
      if (q.v) box.appendChild($("div", "oy-vis", q.v));
      var wrap = $("div", "oy-opts");
      shuffle([q.a].concat(q.w)).forEach(function (o) {
        var b = $("button", "oy-opt", o);
        b.type = "button";
        b.onclick = function () {
          if (busy) return;
          busy = true;
          if (o === q.a) {
            score++;
            b.classList.add("is-ok");
          } else {
            b.classList.add("is-bad");
            [].forEach.call(wrap.children, function (x) {
              if (x.textContent === q.a) x.classList.add("is-ok");
            });
          }
          timer = setTimeout(function () {
            i++;
            busy = false;
            draw();
          }, 850);
        };
        wrap.appendChild(b);
      });
      box.appendChild(wrap);
    }
    start();
    return function () {
      clearTimeout(timer);
    };
  }

  /* ===================== YOZMA JAVOBLI O'YIN (taymer bilan) ===================== */
  function typedGame(box, g) {
    var deck, i, score, t, iv, fbT, locked, timeChip;
    function stop() {
      clearInterval(iv);
      clearTimeout(fbT);
    }
    function intro() {
      stop();
      box.innerHTML = "";
      var c = $("div", "oy-c");
      c.appendChild($("div", "oy-big", g.icon));
      c.appendChild($("h3", "oy-h3", g.title));
      c.appendChild($("p", "oy-mut", g.desc));
      var b = $("button", "oy-btn", "▶️ O'yinni boshlash");
      b.type = "button";
      b.onclick = begin;
      c.appendChild(b);
      box.appendChild(c);
    }
    function begin() {
      stop();
      deck = shuffle(g.qs);
      i = 0;
      score = 0;
      locked = false;
      t = g.perQ || g.total;
      play();
      iv = setInterval(tick, 1000);
    }
    function tick() {
      if (locked) return;
      t--;
      paintTime();
      if (t <= 0) {
        if (g.perQ) next();
        else end();
      }
    }
    function paintTime() {
      if (!timeChip) return;
      timeChip.textContent = "⏱ " + Math.max(t, 0) + " s";
      timeChip.classList.toggle("is-hot", t <= 5);
    }
    function next() {
      i++;
      if (i >= deck.length) {
        end();
        return;
      }
      if (g.perQ) t = g.perQ;
      play();
    }
    function end() {
      stop();
      timeChip = null;
      showResult(box, score, deck.length, begin);
    }
    function play() {
      box.innerHTML = "";
      var q = deck[i],
        c = $("div", "oy-c");
      timeChip = $("span", "oy-chip");
      paintTime();
      c.appendChild(
        bar([
          timeChip,
          $("span", "oy-cnt", i + 1 + "/" + deck.length),
          $("span", "oy-chip", "⭐ " + score),
        ])
      );
      c.appendChild($("div", "oy-eq", q.q));
      var row = $("div", "oy-row");
      var inp = $("input", "oy-input");
      inp.type = "text";
      inp.setAttribute("inputmode", "numeric");
      inp.placeholder = "Javob";
      inp.setAttribute("aria-label", "Javob");
      inp.autocomplete = "off";
      var btn = $("button", "oy-btn", "Tekshirish");
      btn.type = "button";
      var fb = $("p", "oy-fb", "\u00a0");
      function submit() {
        if (locked || inp.value.trim() === "") return;
        locked = true;
        var ok = Number(inp.value) === q.a;
        if (ok) score++;
        inp.classList.add(ok ? "is-ok" : "is-bad");
        fb.textContent = ok ? "✅ To'g'ri!" : "❌ To'g'ri javob: " + q.a;
        fbT = setTimeout(function () {
          locked = false;
          next();
        }, 800);
      }
      inp.addEventListener("input", function () {
        inp.value = inp.value.replace(/\D/g, "");
      });
      inp.addEventListener("keydown", function (e) {
        if (e.key === "Enter") submit();
      });
      btn.onclick = submit;
      row.appendChild(inp);
      row.appendChild(btn);
      c.appendChild(row);
      c.appendChild(fb);
      box.appendChild(c);
      inp.focus({ preventScroll: true });
    }
    intro();
    return stop;
  }

  /* ===================== XOTIRA O'YINI ===================== */
  function memoryGame(box, g) {
    var cards, open, done, moves, timer;
    function start() {
      clearTimeout(timer);
      cards = [];
      g.pairs.forEach(function (p, k) {
        cards.push(
          { id: k * 2, k: k, txt: p[0] },
          { id: k * 2 + 1, k: k, txt: p[1] }
        );
      });
      cards = shuffle(cards);
      open = [];
      done = [];
      moves = 0;
      draw();
    }
    function draw() {
      box.innerHTML = "";
      var c = $("div", "oy-c");
      c.appendChild(
        bar([
          $("span", "oy-chip", "🔄 Harakat: " + moves),
          $("span", "oy-chip", "✅ " + done.length / 2 + "/" + g.pairs.length),
        ])
      );
      c.appendChild($("p", "oy-ask", "Misol va uning javobini toping!"));
      var grid = $("div", "oy-mem");
      cards.forEach(function (cd) {
        var shown = open.indexOf(cd.id) > -1 || done.indexOf(cd.id) > -1;
        var b = $(
          "button",
          "oy-mc" +
            (shown ? " is-open" : "") +
            (done.indexOf(cd.id) > -1 ? " is-ok" : ""),
          shown ? cd.txt : "?"
        );
        b.type = "button";
        b.onclick = function () {
          flip(cd);
        };
        grid.appendChild(b);
      });
      c.appendChild(grid);
      if (done.length === cards.length) {
        var w = $("div");
        w.style.marginTop = "18px";
        w.appendChild(
          $("h3", "oy-h3", "🎉 Barakalla! " + moves + " harakatda topdingiz.")
        );
        var b = $("button", "oy-btn", "🔄 Qayta o'ynash");
        b.type = "button";
        b.onclick = start;
        w.appendChild(b);
        c.appendChild(w);
      }
      box.appendChild(c);
    }
    function flip(cd) {
      if (
        open.length === 2 ||
        open.indexOf(cd.id) > -1 ||
        done.indexOf(cd.id) > -1
      )
        return;
      open.push(cd.id);
      if (open.length === 2) {
        moves++;
        var a = cards.filter(function (x) {
          return x.id === open[0];
        })[0];
        var b = cards.filter(function (x) {
          return x.id === open[1];
        })[0];
        if (a.k === b.k) {
          done.push(a.id, b.id);
          open = [];
          draw();
          return;
        }
        draw();
        timer = setTimeout(function () {
          open = [];
          draw();
        }, 800);
        return;
      }
      draw();
    }
    start();
    return function () {
      clearTimeout(timer);
    };
  }

  /* ===================== SAHIFANI YIG'ISH ===================== */
  function mount(box, g) {
    if (g.kind === "choice") return choiceGame(box, g);
    if (g.kind === "typed") return typedGame(box, g);
    return memoryGame(box, g);
  }

  function build() {
    var root = document.getElementById("oy-root");
    if (!root) return;
    root.innerHTML = "";
    Object.keys(GRADES).forEach(function (n) {
      var G = GRADES[n];
      var sec = $("div", "oy-grade");
      sec.id = "sinf-" + n;
      sec.style.setProperty("--ac1", G.c1);
      sec.style.setProperty("--ac2", G.c2);
      var gt = $("div", "oy-gt");
      gt.appendChild(
        $("span", "oy-gpill", G.emoji + " " + G.name + " o'yinlari")
      );
      sec.appendChild(gt);
      G.games.forEach(function (g, idx) {
        var panel = $("section", "oy-panel");
        var head = document.createElement("header");
        head.appendChild($("span", "oy-hicon", g.icon));
        var ht = $("div", "oy-ht");
        ht.appendChild(
          $("small", null, G.name + " · " + (idx + 1) + "-o'yin · " + g.sub)
        );
        ht.appendChild($("b", null, g.title));
        head.appendChild(ht);
        var rs = $("button", "oy-reset", "🔄");
        rs.type = "button";
        rs.title = "Qayta boshlash";
        rs.setAttribute("aria-label", "Qayta boshlash");
        head.appendChild(rs);
        var body = $("div", "oy-body");
        panel.appendChild(head);
        panel.appendChild(body);
        sec.appendChild(panel);
        var cleanup = mount(body, g);
        rs.onclick = function () {
          if (cleanup) cleanup();
          cleanup = mount(body, g);
        };
      });
      root.appendChild(sec);
    });

    /* Yon paneldagi 1-4 sinf tugmalari tegishli bo'limga o'tkazadi */
    var btns = [].slice.call(document.querySelectorAll(".side .g[data-s]"));
    function mark(n) {
      btns.forEach(function (b) {
        b.classList.toggle("on", b.getAttribute("data-s") === String(n));
      });
    }
    document.addEventListener(
      "click",
      function (e) {
        var b = e.target.closest && e.target.closest(".side .g[data-s]");
        if (!b) return;
        e.stopPropagation();
        e.preventDefault();
        var n = b.getAttribute("data-s"),
          el = document.getElementById("sinf-" + n);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          mark(n);
        }
      },
      true
    );
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (es) {
          es.forEach(function (en) {
            if (en.isIntersecting) mark(en.target.id.replace("sinf-", ""));
          });
        },
        { rootMargin: "-30% 0px -60% 0px" }
      );
      [].forEach.call(root.querySelectorAll(".oy-grade"), function (s) {
        io.observe(s);
      });
    }
    mark(1);
  }

  window.OY_DATA = GRADES;
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", build);
  else build();
})();
