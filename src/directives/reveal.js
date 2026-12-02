let observer;

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -6% 0px",
      },
    );
  }

  return observer;
}

export default {
  mounted(element, binding) {
    element.classList.add("reveal");

    if (binding.value) {
      element.style.setProperty("--reveal-delay", `${binding.value}ms`);
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion || typeof IntersectionObserver === "undefined") {
      element.classList.add("is-visible");
      return;
    }

    const revealObserver = getObserver();
    revealObserver.observe(element);
    element._revealObserver = revealObserver;
  },
  unmounted(element) {
    element._revealObserver?.unobserve(element);
  },
};
