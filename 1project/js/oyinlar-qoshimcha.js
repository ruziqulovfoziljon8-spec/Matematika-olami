/* Matematika olami — qo‘shimcha topshiriqlar (kitobdan)
   Ulanish: oyinlar.html ichida oyinlar.js DAN OLDIN ulang:
   <script src="../js/oyinlar-qoshimcha.js"></script> */
(function () {
  "use strict";
  function T(no, sym, lines, ans, hint, wide) {
    return {
      no: no,
      sym: sym,
      type: "fields",
      html: lines
        .map(function (l) {
          return "<p>" + l + "</p>";
        })
        .join(""),
      ans: ans,
      hint: hint,
      wide: wide,
    };
  }
  function C(no, sym, intro, qs) {
    return { no: no, sym: sym, type: "choice", intro: intro, qs: qs };
  }

  window.OY_EXTRA = [
    T(
      1,
      "kashf",
      [
        "Bir sonni 3 ga ko‘paytirib, 15 ayirildi. Natija 27 bo‘ldi.",
        "1) Noma’lum son: [[a]]",
        "2) Shu sonni 5 ga ko‘paytirib, 10 qo‘shilsa: [[b]]",
      ],
      { a: 14, b: 80 },
      "3 × x − 15 = 27 → 3 × x = 42. Teskari amal bilan toping."
    ),

    T(
      2,
      "sabab",
      [
        "36 ÷ 6 = 6 va 60 ÷ 6 = 10. Bo‘linuvchi 24 ga oshsa, natija 4 ga oshdi.",
        "Bo‘luvchi nechaga teng? [[a]]",
      ],
      { a: 6 },
      "24 ÷ ? = 4."
    ),

    T(
      3,
      "hisob",
      [
        "48 + 36 ni ustun usulida, qismlarga ajratib yoki yaxlitlab hisoblang. Natija: [[a]]",
      ],
      { a: 84 },
      "48 + 36 = 48 + 2 + 34 = 50 + 34."
    ),

    T(
      4,
      "formula",
      [
        "To‘g‘ri to‘rtburchak: uzunligi 9 sm, eni 6 sm.",
        "1) Perimetri: [[a]] sm",
        "2) Eni 2 sm ga oshsa, yangi perimetr: [[b]] sm",
      ],
      { a: 30, b: 34 },
      "P = 2 × (a + b). Yangi eni 8 sm."
    ),

    T(
      5,
      "kashf",
      [
        "Ketma-ketlik: 1, 4, 9, 16, …",
        "1) Keyingi ikki had: [[a]] va [[b]]",
        "2) 10-had: [[c]]",
      ],
      { a: 25, b: 36, c: 100 },
      "Qonuniyat: 1², 2², 3², 4² … n-had = n × n."
    ),

    T(
      6,
      "boshqa",
      ["125 ÷ 5 = [[a]]"],
      { a: 25 },
      "125 = 100 + 25 deb ajrating, har birini 5 ga bo‘ling."
    ),

    T(
      7,
      "birga",
      [
        "Bog‘da 96 tup daraxt 4 qatorga teng taqsimlandi.",
        "1) Har qatorga nechta daraxt? [[a]]",
        "2) Yana 8 tup qo‘shilsa, qatorlar teng qoladimi? (ha / yo‘q) [[b]]",
      ],
      { a: 24, b: ["ha"] },
      "96 ÷ 4. Keyin 104 ÷ 4 ni tekshiring.",
      ["b"]
    ),

    T(
      9,
      "kashf",
      [
        "Qutilarda 36, 48 va 60 ta qalam bor. Qalamlar o‘quvchilarga teng bo‘linadi.",
        "1) Eng ko‘pi bilan nechta o‘quvchi? [[a]]",
        "2) Har bir o‘quvchi A, B, C qutidan nechtadan oladi? [[b]], [[c]], [[d]]",
      ],
      { a: 12, b: 3, c: 4, d: 5 },
      "36, 48 va 60 ning eng katta umumiy bo‘luvchisini toping."
    ),

    T(
      10,
      "birga",
      [
        "Bir tort 8 teng bo‘lakka bo‘lindi. Dilnoza 3/8, Aziza 2/8 qismini yedi, Sardor qolganining yarmini yedi.",
        "1) Dilnoza va Aziza birga: [[a]]",
        "2) Qolgan qism: [[b]]",
        "3) Sardor yegan qism: [[c]]",
        "4) Oxirida qolgan qism: [[d]]",
      ],
      { a: ["5/8"], b: ["3/8"], c: ["3/16"], d: ["3/16"] },
      "Qolgan 3/8 ning yarmi = 3/16. Kasr ko‘rinishida yozing: 3/8.",
      ["a", "b", "c", "d"]
    ),

    T(
      11,
      "hisob",
      ["75 + 48 + 25 = [[a]]"],
      { a: 148 },
      "Qulay usul: 75 + 25 = 100, keyin 48 ni qo‘shing."
    ),

    T(
      12,
      "hisob",
      ["x + 35 = 80, y = 36, z − 18 = 27", "x = [[a]], y = [[b]], z = [[c]]"],
      { a: 45, b: 36, c: 45 },
      "Teskari amal: x = 80 − 35, z = 27 + 18."
    ),

    T(
      13,
      "formula",
      [
        "Qutining o‘lchamlari: 5 sm, 4 sm, 8 sm.",
        "1) Hajmi: [[a]] sm³",
        "2) Shunday 3 ta qutining umumiy hajmi: [[b]] sm³",
      ],
      { a: 160, b: 480 },
      "V = a × b × c, so‘ng 3 ga ko‘paytiring. Qutining o‘lchamlari: 5, 4, 8 sm."
    ),

    T(
      14,
      "texno",
      [
        "Har bir stakan 250 ml. Idishda 1 litr sharbat bor.",
        "1) Sharbat nechta stakanga teng bo‘linadi? [[a]]",
        "2) 3 ta stakan to‘ldirilsa, necha ml qoladi? [[b]]",
      ],
      { a: 4, b: 250 },
      "1 litr = 1000 ml."
    ),

    T(
      15,
      "hisob",
      [
        "(2 × 3 g) + 480 g = [[a]] g",
        "(3 × 450 g) + (2 × 350 g) = [[b]] kg [[c]] g",
      ],
      { a: 486, b: 2, c: 50 },
      "Ikkinchisi: 1350 + 700 = 2050 g."
    ),

    T(
      16,
      "kashf",
      [
        "Muvozanatli tarozilar: 1 kg + 2 kg = ananas; ananas + 2 kg = og‘irlik (tosh); tosh + 1 kg = tarvuz.",
        "Ananas [[a]] kg, tosh [[b]] kg, tarvuz [[c]] kg.",
      ],
      { a: 3, b: 5, c: 6 },
      "Birinchi tarozidan ananas = 3 kg, keyin keyingilari."
    ),

    T(
      19,
      "kashf",
      [
        "16 ning barcha bo‘luvchilarini vergul bilan yozing (masalan: 1,2,…): [[a]]",
      ],
      { a: ["1,2,4,8,16"] },
      "16 ni qoldiqsiz bo‘ladigan sonlar.",
      ["a"]
    ),

    T(
      20,
      "birga",
      [
        "1-guruh 24 ta, 2-guruh 1-guruhdan 8 ta kam, 3-guruh esa 1 va 2-guruh yig‘indisining yarmicha daraxt ekdi.",
        "1) 2-guruh: [[a]]",
        "2) 1 va 2-guruh birga: [[b]]",
        "3) 3-guruh: [[c]]",
        "4) Uchala guruh jami: [[d]]",
      ],
      { a: 16, b: 40, c: 20, d: 60 },
      "24 − 8 = 16. Keyin yig‘indi va uning yarmi."
    ),

    C(
      21,
      "kashf",
      "Uchala qutidagi yozuvlar noto‘g‘ri. Qaysi qutidan meva olib qarasangiz, hammasini aniqlaysiz?",
      [
        {
          q: "Qaysi yozuvli qutidan meva olamiz?",
          o: ["FAQAT OLMA", "FAQAT BANAN", "OLMA VA BANAN"],
          a: 2,
        },
        {
          q: "«OLMA VA BANAN» yozuvli qutidan olma chiqdi. Bu qutida nima bor?",
          o: ["Faqat olma", "Faqat banan", "Olma va banan"],
          a: 0,
        },
      ]
    ),

    C(22, "texno", "3 litrlik va 5 litrlik idish bilan 4 litr suv o‘lchash.", [
      {
        q: "Ahmad 4 litr suvni o‘lchay oladimi?",
        o: ["Ha, o‘lchay oladi", "Yo‘q, o‘lchay olmaydi"],
        a: 0,
      },
    ]),

    T(
      24,
      "hisob",
      [
        "Erkak 50 so‘mga ot sotib olib, 70 so‘mga sotdi. Keyin 70 so‘mga ot sotib olib, 90 so‘mga sotdi.",
        "Jami foyda: [[a]] so‘m",
      ],
      { a: 40 },
      "Har bir savdoning foydasini alohida hisoblab, qo‘shing."
    ),

    C(25, "hayot", "Sevarada 6 ta karton bo‘lagi bor.", [
      {
        q: "Qaysi shaklni kesmasdan yasash mumkin?",
        o: ["A) Kub", "B) Kvadrat piramida", "C) Silindr"],
        a: 0,
      },
    ]),

    T(
      26,
      "birga",
      [
        "Botir, Nodir va Qodir 92 ta olma terdi. Tushlikda 5, 2 va 4 ta olma yedi. Qolgan olmalar teng bo‘lindi.",
        "Yeyilgandan keyin har bir bolada nechtadan olma qoldi? [[a]]",
      ],
      { a: 27 },
      "92 − (5 + 2 + 4) = 81, keyin 3 ga bo‘ling."
    ),

    C(28, "sabab", "Simmetriya o‘qi.", [
      {
        q: "Qaysi rasmda simmetriya o‘qi to‘g‘ri chizilgan?",
        o: ["A", "B", "C", "D"],
        a: 3,
      },
    ]),

    T(
      29,
      "kashf",
      [
        "8, 4, 9, 1, 5, 3 raqamlaridan (har birini bir martadan) tuzilgan eng kichik uch xonali son: [[a]]",
      ],
      { a: 134 },
      "Eng kichik raqamlarni chapdan o‘ngga qo‘ying."
    ),

    T(
      46,
      "hisob",
      [
        "24 metr arqon uch joyidan teng qirqilsa, har bir bo‘lak necha metr? [[a]]",
      ],
      { a: 8 },
      "24 ÷ 3."
    ),

    T(
      50,
      "texno",
      [
        "Kutubxonaga 3 kunda 864 ta kitob keltirildi. 1-kuni 2-kundagidan 96 taga kam; 3-kuni 1 va 2-kun yig‘indisining yarmidan 48 taga ko‘p.",
        "3-kuni nechta kitob keltirilgan? [[a]]",
      ],
      { a: 320 },
      "1+2-kun yig‘indisi S bo‘lsin: S + S/2 + 48 = 864."
    ),

    T(
      52,
      "birga",
      [
        "1, 2, 3, 4, 5 raqamli 5 ta kartochka bor.",
        "1) Raqamlar takrorlanmasdan nechta uch xonali son tuzish mumkin? [[a]]",
        "2) Eng katta va eng kichik sonlar yig‘indisi: [[b]]",
        "3) Takrorlanib tuzilganlar soni takrorlanmaganlardan nechta ko‘p? [[c]]",
      ],
      { a: 60, b: 666, c: 65 },
      "5 × 4 × 3 = 60; takrorlanib: 5 × 5 × 5 = 125. Eng katta 543, eng kichik 123."
    ),

    T(
      53,
      "hayot",
      [
        "Binoda jami 36 ta xona bor. Band xonalar: 1-qavatda 4, 2-qavatda 6, 3-qavatda 5.",
        "Jami nechta bo‘sh xona bor? [[a]]",
      ],
      { a: 21 },
      "Band: 4 + 6 + 5 = 15. Jami − band."
    ),

    T(
      56,
      "kashf",
      [
        "1-idishda 18 l, 2-idishda 6 l ko‘p, 3-idishda 1 va 2-idish yig‘indisining yarmi.",
        "1) 2-idish: [[a]] l  2) 3-idish: [[b]] l  3) Jami: [[c]] l",
        "4) 3-idishdan 7 l olinsa, jami: [[d]] l",
      ],
      { a: 24, b: 21, c: 63, d: 56 },
      "18 + 6 = 24; (18 + 24) ÷ 2 = 21."
    ),

    T(
      57,
      "sabab",
      [
        "A do‘kon dushanbadan yakshanbagacha: 120, 130, 140, 150, 160, 180, 110. B do‘kon: 150, 160, 120, 170, 180, 190, 130. C do‘kon: 100, 110, 130, 120, 140, 150, 100.",
        "1) A do‘kon eng ko‘p sotgan kuni nechta? [[a]]",
        "2) B do‘kon eng kam sotgani nechta? [[b]]",
        "3) C do‘kon haftada jami: [[c]]",
        "4) Uch do‘kon jami: [[d]]",
        "5) A do‘kon payshanba 30 tasini qaytarib olsa: [[e]]",
      ],
      { a: 180, b: 120, c: 850, d: 2940, e: 120 },
      "Har bir ustundagi sonlarni qo‘shing."
    ),

    T(
      59,
      "birga",
      [
        "1-javonda 126 ta kitob, 2-javonda 38 ta kam, 3-javonda 1 va 2-javon yig‘indisidan 47 ta ko‘p.",
        "1) 2-javon: [[a]]  2) 3-javon: [[b]]  3) Jami: [[c]]",
        "4) 3-javondan 25 ta olinsa, qoladi: [[d]]",
        "5) 1-javonga 14 ta qo‘shilsa, jami: [[e]]",
      ],
      { a: 88, b: 261, c: 475, d: 236, e: 489 },
      "126 − 38 = 88; 126 + 88 + 47 = 261."
    ),

    T(
      61,
      "formula",
      [
        "To‘g‘ri to‘rtburchak: uzunligi 12 sm, eni 8 sm.",
        "1) Perimetri: [[a]] sm  2) Yuzi: [[b]] sm²",
        "3) Uzunligi +3, eni −2 bo‘lsa, yangi yuza: [[c]] sm²",
      ],
      { a: 40, b: 96, c: 90 },
      "Yangi o‘lchamlar: 15 sm va 6 sm."
    ),

    T(
      62,
      "sabab",
      [
        "Ali: 5, 6, 4, 7, 8. Vali: 4, 5, 6, 5, 7. Lola: 6, 7, 5, 6, 9 ta kitob.",
        "1) Ali [[a]], Vali [[b]], Lola [[c]] ta kitob o‘qigan.",
        "2) Eng ko‘p o‘qigan o‘quvchi: [[d]]",
        "3) Uchalasi jami: [[e]]",
      ],
      { a: 30, b: 27, c: 33, d: ["lola"], e: 90 },
      "Qatordagi sonlarni qo‘shing.",
      ["d"]
    ),

    T(
      64,
      "kashf",
      [
        "Ali ko‘k kiymagan, Bekzod qizil kiymagan, Diyor yashil kiygan, Kamol sariq kiymagan, Bekzod ko‘k kiygan. (qizil, ko‘k, yashil, sariq)",
        "Ali: [[a]], Bekzod: [[b]], Diyor: [[c]], Kamol: [[d]]",
      ],
      { a: ["sariq"], b: ["kok"], c: ["yashil"], d: ["qizil"] },
      "Avval Bekzod va Diyorni aniqlang, keyin Kamolni.",
      ["a", "b", "c", "d"]
    ),

    T(
      65,
      "hayot",
      [
        "Oila 4 kishi, 3 kun 2 kecha. Transport 120 000, ovqat (kuniga) 80 000, chipta 30 000 so‘m (bir kishi uchun).",
        "1) Transport: [[a]] so‘m  2) 3 kun ovqat: [[b]] so‘m",
        "3) Chiptalar: [[c]] so‘m  4) Jami: [[d]] so‘m",
        "5) 500 000 so‘m yetmaydi. Necha so‘m kam? [[e]]",
      ],
      { a: 480000, b: 960000, c: 120000, d: 1560000, e: 1060000 },
      "Har birini 4 kishiga ko‘paytiring (ovqatni yana 3 kunga)."
    ),

    T(
      66,
      "birga",
      [
        "Ali: 125 + 37, Vali: 248 − 96, Lola: 64 × 3, Nodir: 180 ÷ 4.",
        "Ali [[a]], Vali [[b]], Lola [[c]], Nodir [[d]]",
        "Barcha natijalar yig‘indisi: [[e]]",
      ],
      { a: 162, b: 152, c: 192, d: 45, e: 551 },
      "Har bir amalni alohida bajaring."
    ),

    T(
      67,
      "hisob",
      [
        "Jadval: 6 | 8 / 10 | 12.",
        "Qarama-qarshi kataklardagi sonlar yig‘indisi (6 va 12): [[a]]",
      ],
      { a: 18 },
      "6 + 12 (va 8 + 10 ham shuncha)."
    ),

    T(
      68,
      "formula",
      [
        "S = a × b (a = 15, b = 8): S = [[a]]",
        "P = 2 × (a + b) (a = 12, b = 7): P = [[b]]",
        "V = a × b × c (a = 4, b = 5, c = 3): V = [[c]]",
      ],
      { a: 120, b: 38, c: 60 },
      "Qiymatlarni formulaga qo‘ying."
    ),

    T(
      69,
      "birga",
      [
        "1) 3 quti × 24 ta olma, yana 15 ta olinsa: [[a]]",
        "2) 28 o‘quvchining 3/4 qismi qiz: [[b]]",
        "3) Kitob 18 000 so‘m, 3 ta, 10 000 chegirma: [[c]] so‘m",
      ],
      { a: 87, b: 21, c: 44000 },
      "1) 3 × 24 + 15. 2) 28 ÷ 4 × 3. 3) 3 × 18 000 − 10 000."
    ),

    T(
      71,
      "formula",
      [
        "1) 2x + 37 = 89, x = [[a]]   2) 3x − 14 = 67, x = [[b]]",
        "3) 5(x − 3) = 60, x = [[c]]   4) x/4 + 15 = 28, x = [[d]]",
        "5) Sonning 3 baravaridan 18 ayirilib, 25 qo‘shilsa 100: son = [[e]]",
        "6) Ikki son yig‘indisi 56, birinchisi 8 ga katta: [[f]] va [[g]]",
        "7) Uchta ketma-ket son yig‘indisi 192 (vergul bilan): [[h]]",
      ],
      { a: 26, b: 27, c: 15, d: 52, e: 31, f: 32, g: 24, h: ["63,64,65"] },
      "Teskari amallardan foydalaning. 7) o‘rtadagi son = 192 ÷ 3.",
      ["h"]
    ),

    T(
      72,
      "formula",
      [
        "1) 7/8 − 3/8 = [[a]]   2) 9/10 − 4/10 = [[b]]   3) 6/7 − 2/7 = [[c]]",
        "4) Ali 4/8, Vali 2/8 qismni yedi. Pitsadan qancha qoldi? [[d]]",
      ],
      { a: ["4/8", "1/2"], b: ["5/10", "1/2"], c: ["4/7"], d: ["2/8", "1/4"] },
      "Maxraj o‘zgarmaydi, faqat suratlar ayiriladi. Kasrni 4/8 ko‘rinishida yozing.",
      ["a", "b", "c", "d"]
    ),

    T(
      73,
      "formula",
      [
        "1) 3/5 + 1/5 = [[a]]   2) 4/9 + 2/9 = [[b]]   3) 5/7 + 1/7 = [[c]]",
        "4) Lola 2/4, Nodir 1/4 yedi. Jami: [[d]]",
        "5) Tort 8 bo‘lak: 2/8, 3/8, 1/8 yeyildi. Qoldi: [[e]]",
      ],
      {
        a: ["4/5"],
        b: ["6/9", "2/3"],
        c: ["6/7"],
        d: ["3/4"],
        e: ["2/8", "1/4"],
      },
      "Maxraj o‘zgarmaydi, suratlar qo‘shiladi.",
      ["a", "b", "c", "d", "e"]
    ),

    T(
      76,
      "hisob",
      ["24 → −6 → ×3 → +15 → ÷5. Natijalar: [[a]], [[b]], [[c]], [[d]]"],
      { a: 18, b: 54, c: 69, d: 13.8 },
      "Oxirgi bo‘linma kasr chiqadi: 69 ÷ 5 = 13,8."
    ),

    T(
      77,
      "hayot",
      [
        "1-kuni 240 km, 2-kuni 60 km kam, 3-kuni 2-kundagidan 80 km ko‘p yurildi.",
        "Uch kunda jami: [[a]] km",
      ],
      { a: 680 },
      "240 + 180 + 260."
    ),

    T(
      79,
      "birga",
      [
        "3 o‘quvchi 48 ta masala yechdi. 1-si 2-sidan 6 ta ko‘p, 3-si birinchi va ikkinchining o‘rtachasicha yechdi.",
        "1-o‘quvchi [[a]], 2-o‘quvchi [[b]], 3-o‘quvchi [[c]] ta.",
      ],
      { a: 19, b: 13, c: 16 },
      "2-o‘quvchi x bo‘lsin: x + (x + 6) + (x + 3) = 48."
    ),

    T(
      82,
      "sabab",
      [
        "5-A: 15, 12, 8, 3. 5-B: 12, 15, 7, 4. 5-C: 10, 13, 9, 6. 5-D: 14, 11, 8, 5. 5-E: 9, 14, 10, 5 (baholar 5, 4, 3, 2).",
        "1) Eng ko‘p «5» olgan sinf: [[a]]",
        "2) Eng kam «2» olgan sinf: [[b]]",
        "3) Hamma sinflarda «3» olganlar jami: [[c]]",
        "4) Hamma sinflarda «5» yoki «4» olganlar jami: [[d]]",
      ],
      { a: ["5-a", "5a"], b: ["5-a", "5a"], c: 42, d: 125 },
      "Sinf nomini 5-A ko‘rinishida yozing.",
      ["a", "b"]
    ),
  ];
})();
