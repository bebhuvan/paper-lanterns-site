// Paper Lanterns: light or dark page, decided before the first paint so a dark page never flashes white.
// Also hides a letters rail the reader closed, for the same reason.
// The reader's choice is "day", "sepia", "night" or "auto" (follow the device); it lives in this browser only.
(function () {
  "use strict";
  var root = document.documentElement;
  var dark = window.matchMedia("(prefers-color-scheme: dark)");
  var pref = "auto";
  try {
    var stored = window.localStorage.getItem("pl:theme");
    if (stored === "day" || stored === "sepia" || stored === "night") { pref = stored; }
  } catch (err) { /* storage blocked: follow the device */ }

  function apply() {
    root.setAttribute("data-theme-pref", pref);
    root.setAttribute("data-theme", pref === "auto" ? (dark.matches ? "night" : "day") : pref);
  }
  apply();
  // Reading settings (text size, line spacing, width, paragraphs, alignment, page numbers) are applied here too,
  // before the first paint, so a reader's chosen setting never jumps into place after the text has drawn.
  var READING = { size: "0123", width: "012", leading: "012", paras: "01", justify: "01", folios: "01" };
  Object.keys(READING).forEach(function (name) {
    try {
      var v = window.localStorage.getItem("pl:" + name);
      if (v !== null && v.length === 1 && READING[name].indexOf(v) !== -1) { root.setAttribute("data-" + name, v); }
    } catch (err) { /* storage blocked: standard setting */ }
  });
  // A letters rail the reader closed stays closed; hide it before the first paint (site.js takes over).
  try { if (window.localStorage.getItem("pl:rail") === "closed") { root.classList.add("rail-closed"); } } catch (err) { /* storage blocked: rail open */ }
  dark.addEventListener("change", function () { if (pref === "auto") { apply(); } });

  // site.js calls this when the reader picks a page colour.
  window.plSetTheme = function (value) {
    if (value !== "day" && value !== "sepia" && value !== "night" && value !== "auto") { return; }
    pref = value;
    try {
      if (value === "auto") { window.localStorage.removeItem("pl:theme"); } else { window.localStorage.setItem("pl:theme", value); }
    } catch (err) { /* keep the choice for this page only */ }
    apply();
  };
})();
