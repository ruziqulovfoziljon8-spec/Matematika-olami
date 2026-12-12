/* Matematika olami — Topshiriqlar: 18, 31, 33, 44, 54, 60, 63, 70, 75, 84
   Ulanish: hero/oyinlar.html ichida <script src="../js/oyinlar.js"></script> va <div id="oy-root"></div> */
(function () {
  "use strict";
  var root = document.getElementById("oy-root");
  if (!root) return;

  /* Belgi rasmlari joylashgan papka (oyinlar.html ga nisbatan) */
  var ICON_BASE = "../images/belgilar/";

  var SYM = {
    kashf: {
      n: "Kashf et!",
      f: "05-kashf-et.png",
      e: "💡",
      a: ["#f59e0b", "#f97316"],
    },
    hisob: {
      n: "Hisoblash laboratoriyasi",
      f: "03-hisoblash-laboratoriyasi.png",
      e: "🔬",
      a: ["#16a34a", "#0d9488"],
    },
    texno: {
      n: "Texno-topshiriq",
      f: "10-texno-topshiriq.png",
      e: "📱",
      a: ["#f97316", "#ff4fa3"],
    },
    birga: {
      n: "Birgalikda yeching",
      f: "07-birgalikda-yeching.png",
      e: "👥",
      a: ["#7c4dff", "#a855f7"],
    },
    hayot: {
      n: "Hayotdan misol",
      f: "09-hayotdan-misol.png",
      e: "🏠",
      a: ["#f97316", "#ef4444"],
    },
    sabab: {
      n: "Sababini top",
      f: "02-sababini-top.png",
      e: "❗",
      a: ["#2563eb", "#7c4dff"],
    },
    formula: {
      n: "Formula ustasi",
      f: "04-formula-ustasi.png",
      e: "📝",
      a: ["#16a34a", "#65a30d"],
    },
    boshqa: {
      n: "Boshqacha yo‘l bilan yech",
      f: "06-boshqacha-yol-bilan-yech.png",
      e: "🧩",
      a: ["#f59e0b", "#ff4fa3"],
    },
  };

  /* ---------- yordamchilar ---------- */
  function S(shape, color) {
    return (
      '<span class="tk-s tk-' + shape + '" style="--c:' + color + '"></span>'
    );
  }
  function eq(parts, n) {
    return (
      '<div class="tk-eq">' +
      parts
        .map(function (x) {
          return S(x[0], x[1]);
        })
        .join("<u>+</u>") +
      "<u>=</u><b>" +
      n +
      "</b></div>"
    );
  }
  function norm(v) {
    return String(v)
      .toLowerCase()
      .replace(/\s+/g, "")
      .replace(/[’‘`ʻʼ']/g, "")
      .replace(",", ".");
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  var C = {
    circle: "#2563eb",
    square: "#facc15",
    star: "#ef4444",
    tri: "#38bdf8",
    dia: "#16a34a",
    trap: "#7c3aed",
    rtri: "#1e3a8a",
    pent: "#ef4444",
    arrow: "#65a30d",
  };

  /* ---------- 18-topshiriq ---------- */
  function t18() {
    var c = ["circle", C.circle],
      s = ["square", C.square],
      st = ["star", C.star];
    var tr = ["tri", C.tri],
      d = ["dia", C.dia],
      tp = ["trap", C.trap];
    var rt = ["rtri", C.rtri],
      p = ["pent", C.pent],
      ar = ["arrow", C.arrow];
    return (
      "<p>Har bir belgi bitta raqamni ifodalaydi. Tenglamalar tuzib, belgilarning qiymatini toping.</p>" +
      '<div class="tk-pz">' +
      eq([c, c, s], 8) +
      eq([c, c, c], 6) +
      eq([st, s, st], 10) +
      eq([c, c, st], 7) +
      eq([s, c, st], 9) +
      '<div class="tk-ans">' +
      S("circle", C.circle) +
      " = [[a1]] " +
      S("square", C.square) +
      " = [[a2]] " +
      S("star", C.star) +
      " = [[a3]]</div></div>" +
      '<div class="tk-pz">' +
      eq([tr, d, tr], 14) +
      eq([tp, d, d], 11) +
      eq([tp, d, tr], 12) +
      eq([tr, tp, tp], 11) +
      eq([d, d, d], 12) +
      '<div class="tk-ans">' +
      S("tri", C.tri) +
      " = [[b1]] " +
      S("dia", C.dia) +
      " = [[b2]] " +
      S("trap", C.trap) +
      " = [[b3]]</div></div>" +
      '<div class="tk-pz">' +
      eq([rt, rt, ar], 10) +
      eq([p, p, p], 15) +
      eq([ar, p, ar], 13) +
      eq([rt, p, ar], 12) +
      eq([rt, p, p], 13) +
      '<div class="tk-ans">' +
      S("rtri", C.rtri) +
      " = [[c1]] " +
      S("pent", C.pent) +
      " = [[c2]] " +
      S("arrow", C.arrow) +
      " = [[c3]]</div></div>"
    );
  }

  /* ---------- 44: soat rasmi ---------- */
  function clock() {
    var s =
      '<svg viewBox="0 0 200 200" class="tk-svg tk-clock"><circle cx="100" cy="100" r="92" fill="#fff" stroke="#f59e0b" stroke-width="8"/>';
    for (var i = 0; i < 60; i++) {
      var a = (i * Math.PI) / 30,
        big = i % 5 === 0,
        r1 = big ? 74 : 80;
      s +=
        '<line x1="' +
        (100 + r1 * Math.sin(a)).toFixed(1) +
        '" y1="' +
        (100 - r1 * Math.cos(a)).toFixed(1) +
        '" x2="' +
        (100 + 86 * Math.sin(a)).toFixed(1) +
        '" y2="' +
        (100 - 86 * Math.cos(a)).toFixed(1) +
        '" stroke="' +
        (big ? "#dc2626" : "#64748b") +
        '" stroke-width="' +
        (big ? 3 : 1.2) +
        '"/>';
    }
    for (var n = 1; n <= 12; n++) {
      var b = (n * Math.PI) / 6;
      s +=
        '<text x="' +
        (100 + 60 * Math.sin(b)).toFixed(1) +
        '" y="' +
        (106 - 60 * Math.cos(b)).toFixed(1) +
        '" text-anchor="middle" font-size="16" font-weight="700" fill="#1e293b">' +
        n +
        "</text>";
    }
    return (
      s +
      '<line x1="100" y1="100" x2="100" y2="34" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="100" y1="100" x2="146" y2="100" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="100" r="5" fill="#1e293b"/></svg>'
    );
  }

  /* ---------- 63: ustunli diagramma ---------- */
  function bars() {
    var d = [
      ["Futbol", 12, "#6aa84f"],
      ["Basketbol", 8, "#2563eb"],
      ["Shaxmat", 6, "#f59e0b"],
      ["Suzish", 10, "#7c3aed"],
    ];
    return (
      '<div class="tk-bars">' +
      d
        .map(function (x) {
          return (
            '<div class="tk-bar"><span>' +
            x[1] +
            '</span><i style="height:' +
            x[1] * 14 +
            "px;background:" +
            x[2] +
            '"></i><b>' +
            x[0] +
            "</b></div>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  /* ---------- 70: to‘g‘ri to‘rtburchak chizmasi ---------- */
  function rect70() {
    return (
      '<svg viewBox="0 0 300 215" class="tk-svg"><rect x="20" y="25" width="240" height="160" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="2"/>' +
      '<rect x="90" y="85" width="70" height="100" fill="#fff" stroke="#1e3a8a" stroke-width="2"/>' +
      '<g font-size="13" font-weight="700" fill="#1e293b" text-anchor="middle"><text x="140" y="16">AB = 24 cm</text><text x="14" y="20">A</text><text x="266" y="20">B</text>' +
      '<text x="266" y="200">C</text><text x="14" y="200">D</text><text x="125" y="175">7 cm</text><text x="206" y="110">10 cm</text><text x="282" y="110">16 cm</text></g>' +
      '<line x1="160" y1="85" x2="160" y2="185" stroke="#1e3a8a" stroke-dasharray="5 4"/></svg>'
    );
  }

  /* ---------- topshiriqlar ---------- */
  var TASKS = [
    {
      no: 18,
      sym: "kashf",
      type: "fields",
      html: t18(),
      ans: { a1: 2, a2: 4, a3: 3, b1: 5, b2: 4, b3: 3, c1: 3, c2: 5, c3: 4 },
      hint: "Har bir jadvalda avval bir xil belgidan iborat qatorni toping, masalan ● + ● + ● = 6 → ● = 2.",
    },

    {
      no: 31,
      sym: "hisob",
      type: "fields",
      html:
        "<p>Arifmetik amallarni to‘g‘ri bajarib, o‘quvchiga futbol maydonchasiga yetib borishga yordam bering.</p>" +
        '<div class="tk-chain"><b>46</b><em>×5</em><b>230</b><em>−149</em>[[a]]<em>×4</em>[[b]]<em>+598</em>[[c]]<em>−856</em>[[d]]<em>×3</em><b>198</b> ⚽</div>',
      ans: { a: 81, b: 324, c: 922, d: 66 },
      hint: "Ketma-ket bajaring: 230 − 149 = ? Keyin chiqqan natijani 4 ga ko‘paytiring. Oxirida natija × 3 = 198 bo‘lishi kerak.",
    },

    {
      no: 33,
      sym: "texno",
      type: "fields",
      html:
        "<p>Bir qurilish ishida uch xil uzunlikdagi sim ishlatildi:</p>" +
        '<ol class="tk-ol"><li>Birinchi sim: <b>3 m 45 mm</b></li><li>Ikkinchi sim: <b>2 m 380 mm</b></li><li>Uchinchi sim birinchi va ikkinchi simlar yig‘indisidan <b>1 m 125 mm</b> ga qisqa.</li></ol>' +
        "<p>a) Uchinchi sim uzunligi: [[a]] mm</p>" +
        "<p>b) Uchala simning umumiy uzunligi: [[b]] mm</p>" +
        "<p>d) Umumiy uzunlik metr va millimetrda: [[m]] m [[mm]] mm</p>" +
        '<div ></div>',
      ans: { a: 4300, b: 9725, m: 9, mm: 725 },
      hint: "1 m = 1000 mm. Birinchi sim 3045 mm, ikkinchisi 2380 mm. Avval ularni qo‘shing, keyin 1125 mm ni ayiring.",
    },

    {
      no: 44,
      sym: "hisob",
      type: "choice",
      vis: clock(),
      intro: "Soat millari bir marta aylanishini sanab chiqing.",
      qs: [
        {
          q: "Minut mili bir marta to‘liq aylanganda nechta katta chiziqcha ustidan o‘tadi?",
          o: ["4", "12", "24", "60"],
          a: 1,
        },
        {
          q: "Siferblatda katta va kichik chiziqchalar birga jami nechta?",
          o: ["12", "30", "60", "100"],
          a: 2,
        },
        {
          q: "Katta chiziqchalar nimani anglatadi?",
          o: ["Soatlarni", "Daqiqalarni", "Soniyalarni"],
          a: 0,
        },
        {
          q: "Kichik chiziqchalar-chi?",
          o: ["Soatlarni", "Daqiqalarni", "Kunlarni"],
          a: 1,
        },
      ],
    },

    {
      no: 54,
      sym: "birga",
      type: "fields",
      html:
        "<p>Uch do‘st — Ali, Bobur va Diyor — birgalikda kitob o‘qish musobaqasida ishtirok etdi.</p>" +
        '<ul class="tk-ol"><li>Ali 3 kunda <b>75</b> ta sahifa o‘qidi.</li><li>Bobur har kuni bir xil sonda sahifa o‘qidi va 3 kunda jami <b>90</b> ta sahifa o‘qidi.</li>' +
        "<li>Diyor birinchi kuni <b>20</b> ta sahifa, ikkinchi kuni birinchi kundan 5 ta ko‘p, uchinchi kuni ikkinchi kundan 5 ta ko‘p sahifa o‘qidi.</li></ul>" +
        "<p>1) Bobur har kuni nechta sahifa o‘qigan? [[a]]</p><p>2) Diyor 3 kunda jami nechta sahifa o‘qigan? [[b]]</p><p>3) Uch do‘stning jami o‘qigan sahifalari soni nechta? [[c]]</p>",
      ans: { a: 30, b: 75, c: 240 },
      hint: "Bobur: 90 ÷ 3. Diyor: 20, 25 va 30 sahifa. Oxirida uchala natijani qo‘shing.",
    },

    {
      no: 60,
      sym: "hayot",
      type: "fields",
      html:
        "<p>Ikki velosipedchi bir vaqtda qarama-qarshi yo‘nalishda yo‘lga chiqdi. Birinchisining tezligi <b>12 km/soat</b>, ikkinchisiniki <b>15 km/soat</b>. Ular orasidagi masofa dastlab <b>54 km</b> edi.</p>" +
        '<div class="tk-ride">🚴‍♂️ ←—— 54 km ——→ 🚴</div>' +
        "<p>1) Ular necha soatdan keyin uchrashadi? [[a]] soat</p>" +
        "<p>2) Uchrashgunga qadar birinchisi [[b]] km, ikkinchisi [[c]] km yo‘l bosadi.</p>",
      ans: { a: 2, b: 24, c: 30 },
      hint: "Ular bir-biriga bir soatda 12 + 15 km yaqinlashadi. Vaqt = 54 ÷ (12 + 15).",
    },

    {
      no: 63,
      sym: "sabab",
      type: "fields",
      html:
        "<p>Quyidagi diagrammada sport to‘garagiga qatnashayotgan o‘quvchilar soni ko‘rsatilgan:</p>" +
        bars() +
        "<p>1) Jami nechta o‘quvchi bor? [[a]]</p><p>2) Eng ko‘p qatnashuvchi qaysi to‘garakda? [[b]]</p>" +
        "<p>3) Futbol va suzish qatnashchilarining yig‘indisi: [[c]]</p><p>4) Agar yana 4 nafar o‘quvchi basketbolga qo‘shilsa, nechta bo‘ladi? [[d]]</p>",
      ans: { a: 36, b: ["futbol"], c: 22, d: 12 },
      wide: ["b"],
      hint: "Ustunlar tepasidagi sonlarni qo‘shing: 12 + 8 + 6 + 10.",
    },

    {
      no: 70,
      sym: "formula",
      type: "fields",
      html:
        "<p>ABCD to‘g‘ri to‘rtburchak berilgan: AB = 24 cm, BC = 16 cm. Ichki oq qismning o‘lchamlari 7 cm va 10 cm.</p>" +
        rect70() +
        "<p>1) To‘g‘ri to‘rtburchakning perimetri: [[a]] cm</p><p>2) To‘g‘ri to‘rtburchakning yuzi: [[b]] cm²</p>" +
        "<p>3) Ichki (soyalanmagan) qismning yuzi: [[c]] cm²</p><p>4) Soyalangan qismning yuzi: [[d]] cm²</p>" +
        "<p>5) Uzunligi 3 cm ga, eni 2 cm ga oshirilsa, yangi perimetr [[e]] cm va yangi yuza [[f]] cm²</p>" +
        "<p>6) Perimetri 80 cm bo‘lgan to‘g‘ri to‘rtburchakning eni uzunligidan 6 cm qisqa. Uzunligi [[g]] cm, eni [[h]] cm</p>",
      ans: { a: 80, b: 384, c: 70, d: 314, e: 90, f: 486, g: 23, h: 17 },
      hint: "Perimetr = 2 × (a + b), yuza = a × b. Soyalangan yuza = katta yuza − oq qism yuzi. 6-savol: uzunlik + eni = 40.",
    },

    {
      no: 75,
      sym: "boshqa",
      type: "open",
      html:
        "<p>Bir omborda 3 xil turdagi mahsulot bor: <b>un, guruch va makaron</b>.</p>" +
        '<div class="tk-box">Agar un 5 kg ga oshirilsa va guruch 4 kg ga kamaytirilsa, makaron esa o‘zgarmasa, umumiy massa 7 kg ga ortadi. Agar un 2 baravar, guruch 3 baravar, makaron 4 baravar ortsa, umumiy massa 150 kg bo‘ladi.</div>' +
        "<p><b>Dastlab har bir mahsulotdan necha kilogramm bo‘lgan?</b></p>" +
        '<div class="tk-two"><div class="tk-m1"><b>1-usul. Odatiy usul</b><span>Tenglama tuzib yeching.</span></div>' +
        '<div class="tk-m2"><b>2-usul. Boshqacha yo‘l bilan</b><span>Mantiqiy mulohaza, nisbat yoki boshqa usul.</span></div></div>' +
        '<p class="tk-sm">Masalani daftaringizda ikkala usulda yeching, so‘ng belgilang:</p>',
      checks: ["1-usulda yechdim", "2-usulda yechdim"],
      hint: "Odatiy usul: un = x, guruch = y, makaron = z deb belgilab, ikkita tenglama tuzing. Boshqacha usul: taxmin qilib, shartga qo‘yib tekshiring.",
    },

    {
      no: 84,
      sym: "texno",
      type: "choice",
      vis: '<div></div>',
      intro: "Har bir shiorning davomini toping.",
      qs: (function () {
        var p = [
          [
            "Matematika — fikrlash san’ati.",
            "Har bir masala — bu miyaning mashqi va bilim sari qadam.",
          ],
          [
            "Mashq qilsang — mahorat oshadi.",
            "Bugungi mehnating ertangi yutuqlaring bo‘ladi.",
          ],
          [
            "Niyat qil, rejala, amalga oshir.",
            "Aniq maqsad va izchil harakat seni yuqoriga olib chiqadi.",
          ],
          [
            "Bilim — eng katta boylik.",
            "Matematika seni mantiqiy, aqlli va muvaffaqiyatli qiladi.",
          ],
          [
            "Imkonsiz degan so‘z — faqat bahona.",
            "Har bir qiyinchilikni yengib o‘tsang, g‘alaba seniki!",
          ],
        ];
        return p.map(function (x, i) {
          var wrong = p
            .filter(function (_, j) {
              return j !== i;
            })
            .map(function (y) {
              return y[1];
            });
          var o = shuffle(wrong).slice(0, 2).concat(x[1]);
          o = shuffle(o);
          return { q: "«" + x[0] + "»", o: o, a: o.indexOf(x[1]) };
        });
      })(),
    },
  ];

  /* qo‘shimcha topshiriqlarni asosiy ro‘yxatga qo‘shamiz */
  if (window.OY_EXTRA && Array.isArray(window.OY_EXTRA)) {
    var existingNos = {};
    TASKS.forEach(function (t) {
      existingNos[t.no] = true;
    });
    window.OY_EXTRA.forEach(function (t) {
      if (!existingNos[t.no]) {
        TASKS.push(t);
        existingNos[t.no] = true;
      }
    });
    TASKS.sort(function (a, b) {
      return a.no - b.no;
    });
  }

  /* ---------- holat ---------- */
  var done = {},
    state = {};
  function st(no) {
    return state[no] || (state[no] = { vals: {}, i: 0, ord: null, chk: {} });
  }
  function pIdx(el) {
    var p = el.closest(".oy-panel");
    return p ? +p.getAttribute("data-i") : 0;
  }
  function pEl(i) {
    return root.querySelector('.oy-panel[data-i="' + i + '"]');
  }

  /* ---------- chizish ---------- */
  function topHtml() {
    var n = Object.keys(done).length,
      total = TASKS.length;
    var chips = TASKS.map(function (t, i) {
      return (
        '<a class="tab tk-chip' +
        (done[t.no] ? " on" : "") +
        '" href="#tk-' +
        i +
        '" data-act="go" data-i="' +
        i +
        '">' +
        (done[t.no] ? "✓ " : "") +
        t.no +
        "</a>"
      );
    }).join("");
    return (
      '<div class="tk-top"><div class="oy-bar"><span class="oy-cnt">Bajarildi: ' +
      n +
      "/" +
      total +
      '</span><div class="oy-track"><div style="width:' +
      (n / total) * 100 +
      '%"></div></div></div>' +
      '<div class="tabs tk-tabs">' +
      chips +
      "</div>" +
      (n === total
        ? '<div class="oy-c tk-win"><div class="oy-big">🏆</div><div class="oy-h3">Barakalla! Barcha ' +
          total +
          " ta topshiriq bajarildi!</div></div>"
        : "") +
      "</div>"
    );
  }

  function inputHtml(k, wide) {
    return (
      '<input class="oy-input tk-in' +
      (wide ? " tk-wide" : "") +
      '" data-k="' +
      k +
      '" autocomplete="off" inputmode="' +
      (wide ? "text" : "decimal") +
      '">'
    );
  }
  function actionsHtml(hint) {
    return (
      '<div class="oy-row"><button class="oy-btn" data-act="check">Tekshirish ✔</button><button class="oy-btn tk-ghost" data-act="hint">💡 Maslahat</button></div><div class="oy-fb"></div><div class="tk-hint" hidden>' +
      hint +
      "</div>"
    );
  }

  function choiceHtml(t, s) {
    var vis = t.vis ? '<div class="tk-vis">' + t.vis + "</div>" : "";
    if (s.i >= t.qs.length) {
      return (
        vis +
        '<div class="oy-c"><div class="oy-stars">⭐⭐⭐</div><div class="oy-h3">Ajoyib! Hammasi to‘g‘ri!</div><p class="oy-mut">Qaytadan o‘ynash uchun yuqoridagi ↻ tugmasini bosing.</p></div>'
      );
    }
    var q = t.qs[s.i];
    if (!s.ord)
      s.ord = shuffle(
        q.o.map(function (_, j) {
          return j;
        })
      );
    return (
      vis +
      '<p class="oy-mut tk-c">' +
      t.intro +
      "</p>" +
      '<div class="oy-bar"><span class="oy-cnt">' +
      (s.i + 1) +
      "/" +
      t.qs.length +
      '</span><div class="oy-track"><div style="width:' +
      (s.i / t.qs.length) * 100 +
      '%"></div></div></div>' +
      '<p class="oy-ask">' +
      q.q +
      '</p><div class="oy-opts">' +
      s.ord
        .map(function (j) {
          return (
            '<button class="oy-opt" data-act="opt" data-j="' +
            j +
            '">' +
            q.o[j] +
            "</button>"
          );
        })
        .join("") +
      '</div><div class="oy-fb"></div>'
    );
  }

  function bodyHtml(t) {
    var s = st(t.no);
    if (t.type === "fields") {
      return (
        '<div class="tk-tx">' +
        t.html.replace(/\[\[(\w+)\]\]/g, function (_, k) {
          return inputHtml(k, t.wide && t.wide.indexOf(k) > -1);
        }) +
        "</div>" +
        actionsHtml(t.hint)
      );
    }
    if (t.type === "open") {
      return (
        '<div class="tk-tx">' +
        t.html +
        t.checks
          .map(function (c, i) {
            return (
              '<label class="tk-chk"><input type="checkbox" data-act="chk" data-k="' +
              i +
              '"> ' +
              c +
              "</label>"
            );
          })
          .join("") +
        '</div><div class="oy-row"><button class="oy-btn tk-ghost" data-act="hint">💡 Maslahat</button></div><div class="oy-fb"></div><div class="tk-hint" hidden>' +
        t.hint +
        "</div>"
      );
    }
    return choiceHtml(t, s);
  }

  function panelHtml(i) {
    var t = TASKS[i],
      y = SYM[t.sym];
    return (
      '<section class="oy-panel" id="tk-' +
      i +
      '" data-i="' +
      i +
      '" style="--ac1:' +
      y.a[0] +
      ";--ac2:" +
      y.a[1] +
      '"><header>' +
      '<span class="oy-hicon"><img class="tk-ic" src="' +
      ICON_BASE +
      y.f +
      '" alt="' +
      y.n +
      '" data-e="' +
      y.e +
      '"></span>' +
      '<div class="oy-ht"><small>' +
      y.n +
      "</small><b>" +
      t.no +
      "-topshiriq</b></div>" +
      '<button class="oy-reset" data-act="reset" title="Qaytadan" aria-label="Qaytadan">↻</button></header>' +
      '<div class="oy-body">' +
      bodyHtml(t) +
      "</div></section>"
    );
  }

  function fill(p, i) {
    var t = TASKS[i],
      s = st(t.no);
    Array.prototype.forEach.call(
      p.querySelectorAll("img.tk-ic"),
      function (im) {
        im.addEventListener("error", function () {
          im.replaceWith(document.createTextNode(im.getAttribute("data-e")));
        });
      }
    );
    if (t.type === "fields") {
      Array.prototype.forEach.call(
        p.querySelectorAll(".tk-in"),
        function (inp) {
          var k = inp.getAttribute("data-k");
          if (s.vals[k] != null) inp.value = s.vals[k];
          if (done[t.no]) inp.classList.add("is-ok");
        }
      );
      if (done[t.no]) setFb(p, "🎉 Barakalla! Hammasi to‘g‘ri!", true);
    } else if (t.type === "open") {
      Array.prototype.forEach.call(
        p.querySelectorAll('[data-act="chk"]'),
        function (c) {
          c.checked = !!s.chk[c.getAttribute("data-k")];
        }
      );
      if (done[t.no])
        setFb(p, "🎉 Barakalla! Ikkala usulda ham yechdingiz!", true);
    }
  }

  function render() {
    root.innerHTML =
      '<div class="tk-wrap">' +
      topHtml() +
      '<div class="tk-list">' +
      TASKS.map(function (_, i) {
        return panelHtml(i);
      }).join("") +
      "</div></div>";
    TASKS.forEach(function (_, i) {
      fill(pEl(i), i);
    });
  }
  function rerender(i) {
    var old = pEl(i),
      tmp = document.createElement("div");
    tmp.innerHTML = panelHtml(i);
    var np = tmp.firstChild;
    old.replaceWith(np);
    fill(np, i);
    refreshTop();
  }

  function setFb(p, msg, ok) {
    var f = p.querySelector(".oy-fb");
    if (!f) return;
    f.textContent = msg;
    f.style.color = ok ? "#7ddc8a" : "#ff7a90";
  }
  function refreshTop() {
    var tp = root.querySelector(".tk-top");
    if (tp) tp.outerHTML = topHtml();
  }

  /* ---------- tekshirish ---------- */
  function check(p, i) {
    var t = TASKS[i],
      inputs = p.querySelectorAll(".tk-in"),
      good = 0;
    Array.prototype.forEach.call(inputs, function (inp) {
      var k = inp.getAttribute("data-k"),
        a = t.ans[k],
        v = norm(inp.value);
      var list = Array.isArray(a) ? a : [a];
      var ok =
        v !== "" &&
        list.some(function (x) {
          return norm(x) === v;
        });
      inp.classList.toggle("is-ok", ok);
      inp.classList.toggle("is-bad", !ok);
      if (ok) good++;
    });
    if (good === inputs.length) {
      done[t.no] = true;
      setFb(p, "🎉 Barakalla! Hammasi to‘g‘ri!", true);
      refreshTop();
    } else {
      setFb(
        p,
        "To‘g‘ri: " +
          good +
          "/" +
          inputs.length +
          ". Qizil kataklarni qayta tekshiring.",
        false
      );
    }
  }

  /* ---------- hodisalar ---------- */
  root.addEventListener("input", function (e) {
    var k = e.target.getAttribute && e.target.getAttribute("data-k");
    if (k && e.target.classList.contains("tk-in")) {
      st(TASKS[pIdx(e.target)].no).vals[k] = e.target.value;
      e.target.classList.remove("is-ok", "is-bad");
    }
  });
  root.addEventListener("keydown", function (e) {
    if (
      e.key === "Enter" &&
      e.target.classList &&
      e.target.classList.contains("tk-in")
    )
      check(e.target.closest(".oy-panel"), pIdx(e.target));
  });
  root.addEventListener("change", function (e) {
    if (e.target.getAttribute && e.target.getAttribute("data-act") === "chk") {
      var p = e.target.closest(".oy-panel"),
        i = pIdx(e.target),
        t = TASKS[i],
        s = st(t.no);
      s.chk[e.target.getAttribute("data-k")] = e.target.checked;
      var all = t.checks.every(function (_, j) {
        return s.chk[j];
      });
      if (all) {
        done[t.no] = true;
        setFb(p, "🎉 Barakalla! Ikkala usulda ham yechdingiz!", true);
      } else {
        delete done[t.no];
        setFb(p, "", true);
      }
      refreshTop();
    }
  });
  root.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-act]") : null;
    if (!b || b.tagName === "INPUT") return;
    var act = b.getAttribute("data-act");
    if (act === "go") {
      e.preventDefault();
      var target = document.getElementById("tk-" + b.getAttribute("data-i"));
      if (target && target.scrollIntoView)
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    var p = b.closest(".oy-panel"),
      i = pIdx(b),
      t = TASKS[i];
    if (act === "check") check(p, i);
    else if (act === "hint") {
      var h = p.querySelector(".tk-hint");
      if (h) h.hidden = !h.hidden;
    } else if (act === "reset") {
      delete state[t.no];
      delete done[t.no];
      rerender(i);
    } else if (act === "opt") {
      var s = st(t.no),
        q = t.qs[s.i],
        j = +b.getAttribute("data-j");
      if (j === q.a) {
        b.classList.add("is-ok");
        setFb(p, "✅ To‘g‘ri!", true);
        s.i++;
        s.ord = null;
        if (s.i >= t.qs.length) done[t.no] = true;
        setTimeout(function () {
          rerender(i);
        }, 700);
      } else {
        b.classList.add("is-bad");
        setFb(p, "Yana urinib ko‘ring 🙂", false);
      }
    }
  });

  /* ---------- uslublar (style.css ga tegmaslik uchun shu yerda) ---------- */
  var css = document.createElement("style");
  css.textContent =
    ".tk-top{--ac1:#7c4dff;--ac2:#ff4fa3;margin-bottom:22px}" +
    ".tk-tabs{justify-content:center!important;flex-wrap:wrap!important;overflow:visible!important}" +
    ".tk-win{margin-top:18px;padding:18px;border-radius:22px;background:#7ddc8a1f;border:1px solid #7ddc8a55}" +
    ".oy-hicon{overflow:hidden;padding:0;background:#ffffff33!important}.tk-ic{width:100%;height:100%;object-fit:contain}" +
    ".tk-tx{text-align:left;max-width:700px;margin:0 auto 14px;line-height:1.9;font-weight:500}" +
    ".tk-tx p{margin:10px 0}.tk-sm{color:var(--mut);font-size:.9rem}.tk-c{text-align:center}" +
    ".tk-ol{margin:8px 0 8px 22px;color:var(--mut)}.tk-ol b{color:var(--y)}" +
    ".tk-in{width:92px;margin:2px 6px;padding:8px 10px;font-size:1.05rem;display:inline-block;vertical-align:middle}.tk-wide{width:150px}" +
    ".tk-ghost{background:#1a1640!important;border:1px solid var(--line)!important;box-shadow:none!important}" +
    ".tk-hint{max-width:600px;margin:14px auto 0;padding:12px 16px;border-radius:14px;background:#ffd54f1f;border:1px solid #ffd54f66;color:#ffe9a0;font-size:.93rem;text-align:left}" +
    ".tk-hint[hidden]{display:none}" +
    ".tk-nav{display:flex;justify-content:space-between;gap:12px;margin-top:26px;padding-top:18px;border-top:1px dashed var(--line)}" +
    ".tk-pz{background:#0f0c2b;border:1px solid var(--line);border-radius:18px;padding:14px 16px;margin:12px 0;text-align:center}" +
    ".tk-eq{font-size:1.15rem;font-weight:700;display:flex;gap:8px;align-items:center;justify-content:center;margin:6px 0}.tk-eq u{text-decoration:none;color:var(--mut)}" +
    ".tk-ans{margin-top:10px;padding-top:10px;border-top:1px dashed var(--line);display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap;font-weight:700}" +
    ".tk-s{display:inline-block;width:1.2em;height:1.2em;vertical-align:-.2em;background:var(--c)}" +
    ".tk-circle{border-radius:50%}.tk-star{clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)}" +
    ".tk-tri{clip-path:polygon(50% 0,100% 100%,0 100%)}.tk-dia{clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}" +
    ".tk-trap{clip-path:polygon(18% 0,82% 0,100% 100%,0 100%)}.tk-rtri{clip-path:polygon(0 0,100% 100%,0 100%)}" +
    ".tk-pent{clip-path:polygon(50% 0,100% 38%,82% 100%,18% 100%,0 38%)}.tk-arrow{clip-path:polygon(0 30%,55% 30%,55% 0,100% 50%,55% 100%,55% 70%,0 70%)}" +
    ".tk-chain{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;margin:18px 0;font-size:1.1rem}" +
    ".tk-chain b{padding:8px 16px;border-radius:12px;border:2px solid #f59e0b;background:#0f0c2b}.tk-chain em{font-style:normal;color:#4fc3f7;font-weight:800}" +
    ".tk-svg{display:block;width:100%;max-width:300px;margin:12px auto}.tk-clock{max-width:220px}" +
    ".tk-vis{margin-bottom:12px}" +
    ".tk-qr{margin:14px 0;padding:14px 16px;border-radius:16px;background:#7c4dff22;border:1px dashed #7c4dff;text-align:center;font-size:.95rem}" +
    ".tk-bars{display:flex;align-items:flex-end;justify-content:center;gap:18px;height:210px;margin:16px 0;padding:10px;border-bottom:2px solid var(--line)}" +
    ".tk-bar{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;width:64px}.tk-bar span{font-weight:800;margin-bottom:4px}" +
    ".tk-bar i{display:block;width:100%;border-radius:8px 8px 0 0}.tk-bar b{position:absolute;margin-top:0;transform:translateY(28px);font-size:.78rem;color:var(--mut)}" +
    ".tk-ride{text-align:center;font-size:1.2rem;margin:10px 0}" +
    ".tk-box{padding:14px 16px;border-radius:16px;border:1px solid #ff4fa366;background:#ff4fa314;margin:10px 0}" +
    ".tk-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:12px 0}" +
    ".tk-two div{padding:14px;border-radius:16px;display:flex;flex-direction:column;gap:4px;font-size:.92rem;line-height:1.5}" +
    ".tk-m1{border:2px solid #4f46e5;background:#4f46e514}.tk-m2{border:2px solid #16a34a;background:#16a34a14}" +
    ".tk-chk{display:flex;gap:10px;align-items:center;margin:8px 0;cursor:pointer;font-weight:700}.tk-chk input{width:22px;height:22px;accent-color:#ff4fa3}" +
    ".tk-wrap .oy-body{min-height:0}.tk-list .oy-panel{margin-bottom:30px;scroll-margin-top:90px}.tk-chip{text-decoration:none;color:#fff}" +
    "@media(max-width:620px){.tk-bars{gap:8px}.tk-bar{width:54px}.tk-in{width:78px}.tk-wide{width:120px}.tk-nav .oy-btn{flex:1}}";
  document.head.appendChild(css);

  render();
})();
