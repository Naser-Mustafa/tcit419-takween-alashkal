/* Draws pattern-block shapes as coloured SVG in place of the Unicode glyphs used in project.json. */
(function () {
  var S = 'stroke="#1E1B3A" stroke-width="3" stroke-linejoin="round"';
  var MAP = {
    "▲": ['0 0 60 52', '<polygon points="30,3 57,49 3,49" fill="#2EAD5B" ' + S + '/>'],
    "▼": ['0 0 60 52', '<polygon points="3,3 57,3 30,49" fill="#2EAD5B" ' + S + '/>'],
    "▴": ['0 0 60 52', '<polygon points="30,22 44,47 16,47" fill="#2EAD5B" ' + S + '/>'],
    "■": ['0 0 52 52', '<rect x="3" y="3" width="46" height="46" fill="#FF8A1F" ' + S + '/>'],
    "◆": ['0 0 60 60', '<polygon points="30,3 57,30 30,57 3,30" fill="#FF8A1F" ' + S + '/>'],
    "▬": ['0 0 90 46', '<rect x="3" y="3" width="84" height="40" fill="#4C8DF6" ' + S + '/>'],
    "▰": ['0 0 80 46', '<polygon points="25,3 77,3 55,43 3,43" fill="#3D5AFE" ' + S + '/>'],
    "⏢": ['0 0 90 46', '<polygon points="24,3 66,3 87,43 3,43" fill="#E53935" ' + S + '/>'],
    "⬢": ['0 0 60 56', '<polygon points="16,3 44,3 58,28 44,53 16,53 2,28" fill="#FFC531" ' + S + '/>'],
    "●": ['0 0 52 52', '<circle cx="26" cy="26" r="23" fill="#B39DDB" ' + S + '/>']
  };
  var RE = /[▲▼▴■◆▬▰⏢⬢●]/;
  var RE_G = /[▲▼▴■◆▬▰⏢⬢●]/g;
  var NAMES = {"▲": "مثلث", "▼": "مثلث", "▴": "مثلث صغير", "■": "مربع", "◆": "مربع مُدار", "▬": "مستطيل",
               "▰": "متوازي أضلاع", "⏢": "شبه منحرف", "⬢": "شكل سداسي", "●": "دائرة"};
  var css = document.createElement("style");
  css.textContent = ".shp{display:inline-block;height:1.6em;width:auto;vertical-align:middle;margin:0 .12em}" +
    "button .shp,.opt .shp{height:2.2em}" + ".shp-only .shp{height:3em}" +
    ".emoji .shp,.emoji .shp-only .shp{height:1.15em;max-width:100%}";
  document.head.appendChild(css);
  function svg(ch) {
    var m = MAP[ch];
    return '<svg class="shp" role="img" aria-label="شكل" viewBox="' + m[0] + '" xmlns="http://www.w3.org/2000/svg">' + m[1] + '</svg>';
  }
  function esc(t) { return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function fix(node) {
    var walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, null);
    var list = [], n;
    while ((n = walker.nextNode())) {
      if (RE.test(n.nodeValue) && n.parentNode && !n.parentNode.closest("svg,script,style,title")) list.push(n);
    }
    list.forEach(function (t) {
      var span = document.createElement("span");
      var only = t.nodeValue.replace(RE_G, "").trim() === "";
      span.className = only ? "shp-wrap shp-only" : "shp-wrap";
      span.innerHTML = esc(t.nodeValue).replace(RE_G, svg);
      t.parentNode.replaceChild(span, t);
    });
  }
  function run() {
    fix(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { m.addedNodes.forEach(function (a) {
        if (a.nodeType === 3) { if (RE.test(a.nodeValue) && a.parentNode) fix(a.parentNode); }
        else if (a.nodeType === 1) fix(a);
      }); if (m.type === "characterData" && RE.test(m.target.nodeValue) && m.target.parentNode) fix(m.target.parentNode); });
    }).observe(document.body, {childList: true, subtree: true, characterData: true});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
