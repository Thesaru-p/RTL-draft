import { cancelSectionScroll, scrollToSection } from "./section-scroll.js";

const mobileMenu = document.querySelector(".mobile-menu");
const menuSummary = mobileMenu.querySelector("summary");
const directDestinations = new Set(["#home", "#memories", "#faq", "#contact"]);

document.addEventListener("click", event => {
  const link = event.target.closest("a");

  if (mobileMenu.open && (!mobileMenu.contains(event.target) || mobileMenu.contains(link))) {
    mobileMenu.open = false;

    if (link && mobileMenu.contains(link)) {
      menuSummary.focus({ preventScroll: true });
    }
  }

  const fragment = link?.getAttribute("href");
  if (event.defaultPrevented || !directDestinations.has(fragment)
    || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const destination = document.getElementById(fragment.slice(1));
  if (!destination) return;

  event.preventDefault();
  cancelSectionScroll();
  if (location.hash !== fragment) history.pushState(null, "", fragment);
  const title = document.getElementById(destination.getAttribute("aria-labelledby"));
  title?.focus({ preventScroll: true });

  if (fragment === "#home") {
    window.scrollTo({ top: 0, behavior: "instant" });
  } else if (fragment === "#memories" || fragment === "#faq") {
    scrollToSection(destination);
  } else {
    destination.scrollIntoView({ block: "start", behavior: "instant" });
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && mobileMenu.open) {
    mobileMenu.open = false;
    menuSummary.focus();
  }
});
