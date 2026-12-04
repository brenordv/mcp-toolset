// Reveals [data-reveal] elements once as they scroll into view. Each element is hidden only in the
// same step that starts observing it, so the page stays fully visible if this script never runs.
(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -10% 0px" },
  );

  for (const element of document.querySelectorAll("[data-reveal]")) {
    element.classList.add("will-reveal");
    observer.observe(element);
  }
})();