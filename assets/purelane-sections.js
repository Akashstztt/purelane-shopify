/**
 * Purelane section kit — shared behavior.
 * - Reveal-on-scroll for .pl-rv elements (mirrors the prototype's .rv/.in pattern).
 * - Re-runs on Shopify theme-editor section load/select so edits in the
 *   customizer don't leave newly-added blocks stuck at opacity:0.
 * - No-ops entirely under prefers-reduced-motion.
 */
(function () {
  function initReveal(root) {
    var scope = root || document;
    var revs = scope.querySelectorAll('.pl-rv:not([data-pl-observed])');
    if (!revs.length) return;

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      revs.forEach(function (el) {
        el.classList.add('in');
        el.setAttribute('data-pl-observed', '1');
      });
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
    );

    revs.forEach(function (el) {
      el.setAttribute('data-pl-observed', '1');
      io.observe(el);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initReveal(document);
  });

  // Theme editor: re-init when a section is loaded/re-rendered so blocks
  // added via the customizer animate in instead of staying invisible.
  document.addEventListener('shopify:section:load', function (event) {
    initReveal(event.target);
  });
  document.addEventListener('shopify:section:select', function (event) {
    initReveal(event.target);
  });
})();
