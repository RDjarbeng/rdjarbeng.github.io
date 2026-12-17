// Adds .is-playing to each .anim card while it is on screen. Without JavaScript the drawing stays still.
(function () {
  if (window.animPlayerLoaded || !("IntersectionObserver" in window)) return;
  window.animPlayerLoaded = true;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      entry.target.classList.toggle("is-playing", entry.isIntersecting);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll(".anim").forEach(function (el) { observer.observe(el); });
})();
