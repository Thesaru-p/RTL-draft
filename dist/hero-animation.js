const video = document.querySelector(".hero-video");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function updatePlayback() {
  if (reducedMotion.matches) {
    video.pause();
    return;
  }

  video.muted = true;
  if (!video.hasAttribute("src")) video.src = video.dataset.src;
  if (!document.hidden && video.paused) {
    // Autoplay can be blocked by browser settings. Keep the hero readable.
    video.play().catch(() => {});
  }
}

reducedMotion.addEventListener("change", updatePlayback);
document.addEventListener("visibilitychange", updatePlayback);
window.addEventListener("pageshow", updatePlayback);
updatePlayback();

