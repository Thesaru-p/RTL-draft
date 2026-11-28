const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const scrollKeys = new Set(["PageUp", "PageDown", "Home", "End", "ArrowUp", "ArrowDown", " "]);
let finishScroll;

export function isSectionScrollActive() {
  return Boolean(finishScroll);
}

export function cancelSectionScroll() {
  if (!finishScroll) return;
  finishScroll();
  window.scrollTo({ top: window.scrollY, behavior: "instant" });
}

export function scrollToSection(destination) {
  cancelSectionScroll();
  if (reducedMotion.matches) {
    destination.scrollIntoView({ block: "start", behavior: "instant" });
    return;
  }

  const controller = new AbortController();
  const options = { passive: true, signal: controller.signal };
  let quietTimer;

  finishScroll = () => {
    clearTimeout(quietTimer);
    controller.abort();
    finishScroll = undefined;
  };

  // Keep the bypass active until the native smooth scroll stops producing events.
  const waitForQuiet = () => {
    clearTimeout(quietTimer);
    quietTimer = setTimeout(finishScroll, 180);
  };

  window.addEventListener("scroll", waitForQuiet, options);
  window.addEventListener("wheel", cancelSectionScroll, { ...options, capture: true });
  window.addEventListener("pointerdown", cancelSectionScroll, options);
  window.addEventListener("popstate", cancelSectionScroll, options);
  window.addEventListener("keydown", event => {
    if (scrollKeys.has(event.key)) cancelSectionScroll();
  }, { ...options, capture: true });

  waitForQuiet();
  destination.scrollIntoView({ block: "start", behavior: "smooth" });
}
