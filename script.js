// Respect reduced motion: don't autoplay the hero video.
(function () {
  var q = window.matchMedia("(prefers-reduced-motion: reduce)");
  function apply() {
    document.querySelectorAll("video[autoplay]").forEach(function (v) {
      if (q.matches) { v.pause(); v.controls = true; }
      else { v.controls = false; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    });
  }
  apply();
  if (q.addEventListener) q.addEventListener("change", apply);
})();
