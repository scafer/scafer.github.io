// Shared by all Amparo pages: picks the visitor's language and remembers a manual choice.
window.AmparoLang = (function () {
  var LANGS = ["en", "pt", "es", "fr", "de", "it", "nl", "pl"];
  var KEY = "amparo-lang";
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function pick() {
    var s = saved();
    if (s && LANGS.indexOf(s) >= 0) return s;
    var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
    for (var i = 0; i < prefs.length; i++) {
      var base = String(prefs[i]).toLowerCase().split("-")[0];
      if (LANGS.indexOf(base) >= 0) return base;
    }
    return "en";
  }
  function save(l) { try { localStorage.setItem(KEY, l); } catch (e) { } }
  // Fills a <select> with the languages, each in its own name.
  function fill(select, current, onChange) {
    var names = { en: "English", pt: "Português", es: "Español", fr: "Français", de: "Deutsch", it: "Italiano", nl: "Nederlands", pl: "Polski" };
    LANGS.forEach(function (l) { var o = document.createElement("option"); o.value = l; o.textContent = names[l]; select.appendChild(o); });
    select.value = current;
    select.addEventListener("change", function () { save(select.value); onChange(select.value); });
  }
  return { LANGS: LANGS, pick: pick, fill: fill };
})();
