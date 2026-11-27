const video = document.querySelector(".hero-video");
const hero = video.closest(".hero");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let inView = false;

function updatePlayback() {
  if (document.hidden || !inView || reducedMotion.matches) {
    video.pause();
    return;
  }

  if (!video.hasAttribute("src")) video.src = video.dataset.src;
  video.play().catch(() => hero.classList.remove("has-animation"));
}

video.addEventListener("playing", () => {
  hero.classList.add("has-animation");
});

video.addEventListener("error", () => {
  hero.classList.remove("has-animation");
});

reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches) {
    hero.classList.remove("has-animation");
  }

  updatePlayback();
});

new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  updatePlayback();
}, { threshold: 0.12 }).observe(hero);
document.addEventListener("visibilitychange", updatePlayback);

