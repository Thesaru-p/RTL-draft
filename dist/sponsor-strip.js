const strip = document.querySelector(".partner-section");
const viewport = strip.querySelector(".partner-viewport");
const track = strip.querySelector(".partner-track");
const motion = matchMedia("(prefers-reduced-motion: reduce)");

const repeatedLogos = track.firstElementChild.cloneNode(true);
repeatedLogos.setAttribute("aria-hidden", "true");
repeatedLogos.inert = true;
track.append(repeatedLogos);

function syncMotionMode() {
  strip.classList.toggle("has-marquee", !motion.matches);

  if (!motion.matches) viewport.scrollLeft = 0;
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(([entry]) => {
    strip.classList.toggle("is-marquee-offscreen", !entry.isIntersecting);
  });
  observer.observe(viewport);
}

motion.addEventListener("change", syncMotionMode);
syncMotionMode();

