// Light/dark mode. No visible control: double-click (or double-tap) any empty
// part of the page to switch. Follows the system setting until then.
// Loaded blocking in <head> so the page never flashes the wrong theme.
(function () {
  var root = document.documentElement;
  var system = matchMedia("(prefers-color-scheme: dark)");
  var choice = null; // in-memory copy, so switching works even if storage is blocked
  try { choice = localStorage.getItem("theme"); } catch (e) { /* storage blocked: use the system setting */ }
  function apply() {
    root.dataset.theme = choice || (system.matches ? "dark" : "light");
    dispatchEvent(new Event("themechange"));
  }
  apply();
  system.addEventListener("change", apply);
  addEventListener("storage", function (e) { if (e.key === "theme") { choice = e.newValue; apply(); } });

  // things with their own click behaviour, or media
  var BUSY = "a,button,input,textarea,select,label,img,svg,video,iframe,pre,.card,.alert,[onclick],[role=button]";
  // Is the pointer on actual glyphs? Headings and paragraphs are full-width
  // boxes, so checking the element alone would rule out the blank space beside them.
  function onText(e) {
    var range = document.createRange();
    return Array.prototype.some.call(e.target.childNodes, function (n) {
      if (n.nodeType !== 3 || !n.data.trim()) return false;
      range.selectNodeContents(n);
      return Array.prototype.some.call(range.getClientRects(), function (r) {
        return e.clientX >= r.left - 6 && e.clientX <= r.right + 6 &&
          e.clientY >= r.top && e.clientY <= r.bottom;
      });
    });
  }
  function isEmpty(e) {
    return e.isPrimary !== false && e.button === 0 && e.target.closest &&
      document.querySelector(".navbar") && !e.target.closest(BUSY) && !onText(e);
  }

  // the browser's double-click would otherwise select the nearest word
  addEventListener("mousedown", function (e) { if (e.detail > 1 && isEmpty(e)) e.preventDefault(); });

  // pointerup rather than dblclick: iOS Safari doesn't reliably fire dblclick on empty space
  var last = null;
  addEventListener("pointerup", function (e) {
    if (!isEmpty(e)) { last = null; return; }
    var hit = last && e.timeStamp - last.t < 400 &&
      Math.hypot(e.clientX - last.x, e.clientY - last.y) < 30;
    last = hit ? null : { t: e.timeStamp, x: e.clientX, y: e.clientY };
    if (!hit) return;
    var flip = function () {
      choice = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("theme", choice); } catch (e) { /* storage blocked: lasts for this page only */ }
      apply();
    };
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      document.startViewTransition(flip);
    else flip();
  });
})();
