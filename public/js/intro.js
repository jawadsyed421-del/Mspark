// Homepage intro: a fishing boat with "MSPARK" on the bow sails on animated waves,
// then the screen splits down the middle and opens like a curtain onto the homepage.
// Plays once per browser session. Add ?intro to the URL to see it again.
(function () {
  var root = document.documentElement;
  if (!root.classList.contains("intro-on")) return;

  var intro = document.getElementById("intro");
  var tpl = document.getElementById("intro-scene");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var HOLD = reduce ? 1200 : 2800; // how long the boat is shown before the curtain opens

  // Same scene in both halves, so the logo splits down the middle as the curtain opens.
  [].forEach.call(intro.querySelectorAll(".curtain"), function (half) {
    half.appendChild(tpl.content.cloneNode(true));
  });

  var opened = false;
  function open() {
    if (opened) return;
    opened = true;
    try { sessionStorage.setItem("mspark-intro-seen", "1"); } catch (e) {}
    intro.classList.add("is-opening");
    setTimeout(function () {
      root.classList.remove("intro-on");
      intro.remove();
    }, reduce ? 400 : 1300);
  }

  var timer = setTimeout(open, HOLD);
  function early() { clearTimeout(timer); open(); }
  intro.addEventListener("click", early);
  window.addEventListener("keydown", early, { once: true });
  window.addEventListener("wheel", early, { once: true, passive: true });
  window.addEventListener("touchmove", early, { once: true, passive: true });
})();
