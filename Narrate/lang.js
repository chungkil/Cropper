// 언어 토글(8개 언어). 기본 영어(앱 기본 언어). 선택은 localStorage에 저장.
// zh = 간체(zh-Hans), zht = 번체(zh-Hant), pt = 포르투갈어(브라질).
(function () {
  var KEY = "narrate-lang";
  var LANGS = ["en", "ko", "zh", "zht", "es", "pt", "fr", "de"];
  var HTML_LANG = { zh: "zh-Hans", zht: "zh-Hant", pt: "pt-BR" };
  // 브라우저 언어 → 지원 언어. 대만·홍콩·마카오와 zh-Hant 는 번체, 나머지 zh 계열은 간체로 본다.
  function detect() {
    var nav = (navigator.language || "").toLowerCase();
    if (nav.indexOf("zh") === 0) {
      return /hant|-tw|-hk|-mo/.test(nav) ? "zht" : "zh";
    }
    var two = nav.slice(0, 2);
    return LANGS.indexOf(two) >= 0 ? two : "en";
  }
  function apply(lang) {
    if (LANGS.indexOf(lang) < 0) lang = "en";
    document.body.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("lang", HTML_LANG[lang] || lang);
    var btns = document.querySelectorAll(".langbar button");
    btns.forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-set") === lang);
    });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }
  function init() {
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    apply(saved || detect());
    document.querySelectorAll(".langbar button").forEach(function (b) {
      b.addEventListener("click", function () { apply(b.getAttribute("data-set")); });
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
