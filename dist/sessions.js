import { isSectionScrollActive } from "./section-scroll.js";

const stage = document.querySelector(".session-sticky");
const section = stage.closest(".sessions");
const tabList = stage.querySelector(".session-list");
const tabs = Array.from(tabList.querySelectorAll("a"));
const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)));
const progress = stage.querySelector(".session-progress");
const hint = progress.querySelector(".session-progress-hint");
const counter = progress.querySelector(".session-count");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const compactTabs = matchMedia("(max-width: 1000px)");
const exitFraction = 0.42;
const transitionTime = 410;
const minimumSessionTime = 560;
const heading = section.querySelector(".section-heading");

let active = -1;
let linked = false;
let step = 0;
let stickyTop = 0;
let scrollUpdate = 0;
let entrance;
let departure;
let settleUntil = 0;

function select(index) {
  if (index === active) return;

  const previous = panels[active];
  const direction = Math.sign(index - active);
  entrance?.cancel();
  departure?.cancel();
  active = index;

  tabs.forEach((tab, position) => {
    const current = position === index;
    const panel = panels[position];
    tab.setAttribute("aria-selected", String(current));
    tab.tabIndex = current ? 0 : -1;
    panel.classList.remove("is-leaving");
    panel.hidden = !current;
    panel.inert = !current;
    panel.setAttribute("aria-hidden", String(!current));
  });

  counter.textContent = String(index + 1).padStart(2, "0") + " / " + String(tabs.length).padStart(2, "0");
  if (!previous || motion.matches) return;

  settleUntil = performance.now() + minimumSessionTime;
  const incoming = panels[index];
  previous.hidden = false;
  previous.classList.add("is-leaving");
  entrance = incoming.animate(
    [{ transform: "translateY(" + (14 * direction) + "px) scale(.995)" }, { transform: "none" }],
    { duration: transitionTime, easing: "cubic-bezier(.2,.7,.2,1)" }
  );
  departure = previous.animate(
    [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(" + (-10 * direction) + "px)" }],
    { duration: 330, easing: "ease-out" }
  );
  departure.onfinish = () => {
    if (panels[active] !== previous) {
      previous.hidden = true;
      previous.classList.remove("is-leaving");
    }
  };
}

function startAt() {
  return scrollY + heading.getBoundingClientRect().bottom
    + parseFloat(getComputedStyle(heading).marginBottom) - stickyTop;
}

function updateFromScroll() {
  scrollUpdate = 0;
  if (!linked || isSectionScrollActive()) return;

  const start = startAt();
  const fraction = (scrollY - start) / step;
  if (fraction < -0.25 || fraction > tabs.length - 1 + exitFraction + 0.2) return;

  const requested = Math.max(0, Math.min(tabs.length - 1, Math.round(fraction)));
  if (requested === active) return;

  // Some touch and trackpad momentum reaches the page as non-cancelable scroll.
  if (performance.now() < settleUntil) {
    scrollToStep(start, active);
    return;
  }

  const next = active + Math.sign(requested - active);
  select(next);
  if (requested !== next) scrollToStep(start, next);
}

function scrollToStep(start, index) {
  window.scrollTo({ top: Math.round(start + index * step), behavior: "instant" });
}

function scheduleScrollUpdate() {
  if (!scrollUpdate) scrollUpdate = requestAnimationFrame(updateFromScroll);
}

function measure() {
  const height = stage.offsetHeight;
  stickyTop = Math.max(12, Math.floor((innerHeight - height) / 2));
  step = Math.max(280, Math.min(460, Math.round(innerHeight * 0.46)));
  linked = !motion.matches && height + 24 < innerHeight;
  section.classList.toggle("is-scroll-linked", linked);
  section.style.setProperty("--session-top", stickyTop + "px");
  section.style.setProperty("--session-travel", step * (tabs.length - 1 + exitFraction) + "px");
  hint.textContent = linked ? "Scroll or choose a session" : "Choose a session";
  scheduleScrollUpdate();
}

// Clamp large wheel or page-scroll jumps only inside the programme sequence.
function limitScrollJump(event, delta) {
  if (!linked || !delta || !event.cancelable) return;

  const start = startAt();
  const last = tabs.length - 1;
  const end = start + (last + exitFraction) * step;
  const direction = Math.sign(delta);
  const proposed = scrollY + delta;
  const passes = (position, boundary) => direction * (position - boundary) > 0;
  const entering = direction > 0 ? scrollY < start - 1 : scrollY > end + 1;

  if (entering) {
    const firstStop = direction > 0 ? start : start + last * step;
    if (!passes(proposed, firstStop + direction * step * 0.45)) return;

    event.preventDefault();
    select(direction > 0 ? 0 : last);
    settleUntil = performance.now() + minimumSessionTime;
    scrollToStep(start, direction > 0 ? 0 : last);
    return;
  }

  if (scrollY < start - 1 || scrollY > end + 1) return;

  const next = active + direction;
  const hasNext = next >= 0 && next <= last;
  const boundary = hasNext ? start + next * step : direction > 0 ? end : start;
  const readingEdge = hasNext ? start + (active + direction * 0.48) * step : boundary;

  if (performance.now() < settleUntil && passes(proposed, readingEdge)) {
    event.preventDefault();
    return;
  }

  if (hasNext && passes(proposed, boundary)) {
    event.preventDefault();
    select(next);
    scrollToStep(start, next);
  }
}

function goTo(index, { scroll = true, focus = false } = {}) {
  select(index);
  if (focus) tabs[index].focus({ preventScroll: true });
  if (!scroll) return;

  if (linked) {
    scrollToStep(startAt(), index);
  } else {
    stage.scrollIntoView({ block: "start", behavior: "instant" });
  }
}

function followHash() {
  const index = tabs.findIndex(tab => tab.hash === location.hash);
  if (index !== -1) goTo(index);
}

tabList.setAttribute("role", "tablist");
tabList.setAttribute("aria-orientation", "horizontal");
stage.querySelector(".session-layout").classList.add("sessions-enhanced");
tabs.forEach((tab, index) => {
  const panel = panels[index];
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", panel.id);
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", tab.id);
  panel.tabIndex = 0;
});

progress.hidden = false;
const initial = tabs.findIndex(tab => tab.hash === location.hash);
select(Math.max(0, initial));
measure();
if (initial !== -1) requestAnimationFrame(followHash);

window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
window.addEventListener("wheel", event => {
  if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
  const multiplier = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
  limitScrollJump(event, event.deltaY * multiplier);
}, { passive: false });
window.addEventListener("keydown", event => {
  if (event.defaultPrevented || !["PageDown", "PageUp"].includes(event.key)
    || event.target.closest("input, textarea, select, [contenteditable]")) return;
  limitScrollJump(event, innerHeight * 0.88 * (event.key === "PageDown" ? 1 : -1));
});
window.addEventListener("resize", measure);
window.addEventListener("hashchange", followHash);
new ResizeObserver(measure).observe(stage);
motion.addEventListener("change", () => {
  if (motion.matches) {
    entrance?.cancel();
    departure?.cancel();
    for (const panel of panels) {
      if (panel.classList.contains("is-leaving")) {
        panel.classList.remove("is-leaving");
        panel.hidden = true;
      }
    }
  }
  measure();
});

document.addEventListener("click", event => {
  const link = event.target.closest('a[href^="#session-"]');
  if (event.defaultPrevented || !link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const index = tabs.findIndex(tab => tab.hash === link.hash);
  if (index === -1) return;

  event.preventDefault();
  if (tabList.contains(link)) {
    history.replaceState(null, "", link.hash);
    goTo(index, { scroll: linked });
  } else {
    if (link.hash !== location.hash) history.pushState(null, "", link.hash);
    goTo(index);
  }
});

tabList.addEventListener("keydown", event => {
  const index = tabs.indexOf(event.target);
  if (index === -1) return;

  const row = compactTabs.matches ? 3 : 6;
  const offsets = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -row, ArrowDown: row };
  let next = index;

  if (event.key === "Home") next = 0;
  else if (event.key === "End") next = tabs.length - 1;
  else if (Object.hasOwn(offsets, event.key)) next = (index + offsets[event.key] + tabs.length) % tabs.length;
  else if (event.key !== " ") return;

  event.preventDefault();
  history.replaceState(null, "", tabs[next].hash);
  goTo(next, { scroll: linked, focus: true });
});

