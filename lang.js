(function () {
  var storageKey = "arkcoin-lang";
  var buttons = {
    en: document.getElementById("lang-en"),
    pl: document.getElementById("lang-pl")
  };

  function apply(lang) {
    lang = lang === "pl" ? "pl" : "en";
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-en][data-pl]").forEach(function (el) {
      el.textContent = el.getAttribute("data-" + lang);
    });
    if (buttons.en && buttons.pl) {
      buttons.en.setAttribute("aria-pressed", String(lang === "en"));
      buttons.pl.setAttribute("aria-pressed", String(lang === "pl"));
    }
    try { localStorage.setItem(storageKey, lang); } catch (e) {}
  }

  var initial = "en";
  try {
    var params = new URLSearchParams(window.location.search);
    if (params.get("lang") === "pl" || params.get("lang") === "en") {
      initial = params.get("lang");
    } else if (localStorage.getItem(storageKey)) {
      initial = localStorage.getItem(storageKey);
    }
  } catch (e) {}
  apply(initial);

  if (buttons.en) buttons.en.addEventListener("click", function () { apply("en"); });
  if (buttons.pl) buttons.pl.addEventListener("click", function () { apply("pl"); });
})();
