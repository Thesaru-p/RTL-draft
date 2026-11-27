const mobileMenu = document.querySelector(".mobile-menu");
const menuSummary = mobileMenu.querySelector("summary");

document.addEventListener("click", event => {
  const link = event.target.closest("a");

  if (mobileMenu.open && (!mobileMenu.contains(event.target) || mobileMenu.contains(link))) {
    mobileMenu.open = false;

    if (link && mobileMenu.contains(link)) {
      menuSummary.focus({ preventScroll: true });
    }
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && mobileMenu.open) {
    mobileMenu.open = false;
    menuSummary.focus();
  }
});
