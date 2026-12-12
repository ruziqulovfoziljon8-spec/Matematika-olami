/* Mobil menyu — barcha sahifalarda script.js DAN KEYIN ulang:
   <script src="./js/script.js"></script>
   <script src="./js/menu.js"></script>   (hero/ ichidagi sahifalarda ../js/menu.js) */
(function () {
  "use strict";
  var tg = document.querySelector(".tg");
  var links = document.querySelector(".links");
  if (!tg || !links) return;

  /* ☰ belgisi o‘rniga 3 ta chiziq */
  tg.textContent = "";
  tg.setAttribute("aria-label", "Menyu");
  tg.setAttribute("aria-expanded", "false");

  function placeOrigin() {
    var r = tg.getBoundingClientRect();
    links.style.setProperty(
      "--ox",
      window.innerWidth - (r.left + r.width / 2) + "px"
    );
    links.style.setProperty("--oy", r.top + r.height / 2 + "px");
  }
  function setOpen(open) {
    if (open) placeOrigin();
    links.classList.toggle("open", open);
    tg.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    tg.setAttribute("aria-expanded", open ? "true" : "false");
  }

  /* script.js dagi eski toggle bilan to‘qnashmasligi uchun capture bosqichida ushlaymiz */
  document.addEventListener(
    "click",
    function (e) {
      if (e.target.closest(".tg")) {
        e.stopImmediatePropagation();
        e.preventDefault();
        setOpen(!links.classList.contains("open"));
      } else if (e.target.closest(".links a")) {
        setOpen(false);
      }
    },
    true
  );

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 820) setOpen(false);
    else if (links.classList.contains("open")) placeOrigin();
  });
})();
