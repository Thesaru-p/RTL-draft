const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const canReveal = "IntersectionObserver" in window;

if (canReveal && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) reveal(target);
    }
  }, { rootMargin: "0px 0px -6% 0px" });

  function reveal(element, instant = false) {
    if (element.dataset.scrollState !== "pending") return;
    element.dataset.scrollState = instant ? "shown" : "entered";
    observer.unobserve(element);
  }

  function watch(element, kind, delay = 0) {
    if (element.getBoundingClientRect().bottom <= 0) return;
    element.dataset.scrollEffect = kind;
    element.dataset.scrollState = "pending";
    element.style.setProperty("--scroll-delay", delay + "ms");
    observer.observe(element);
  }

  function wrapHeadingWords(heading) {
    const textNodes = Array.from(heading.childNodes).filter(node =>
      node.nodeType === Node.TEXT_NODE && node.textContent.trim()
    );
    let index = 0;

    for (const node of textNodes) {
      const words = document.createDocumentFragment();
      for (const part of node.textContent.split(/(\s+)/)) {
        if (!part || !part.trim()) {
          words.append(part);
          continue;
        }

        const word = document.createElement("span");
        word.className = "scroll-word";
        word.style.setProperty("--word-delay", Math.min(index++, 10) * 39 + "ms");
        word.textContent = part;
        words.append(word);
      }
      node.replaceWith(words);
    }
  }

  for (const heading of document.querySelectorAll("main > section:not(.hero) h2")) {
    wrapHeadingWords(heading);
    watch(heading, "heading");
  }

  const groups = [
    { selector: ".section-heading .eyebrow, .community-copy .eyebrow, .faq .eyebrow, .contact-cta > .eyebrow", kind: "rise" },
    { selector: ".section-heading p, .community-copy > p, .faq h2 + p, .contact-cta > p", kind: "rise", delay: 105 },
    { selector: ".campus-grid > li, .overview-card, .path-grid > li", kind: "rise", stagger: 68 },
    { selector: ".questions > details", kind: "rise", stagger: 57 },
    { selector: ".overview-photo, .community-photo, .gallery > a", kind: "media", stagger: 70 },
    { selector: ".community-copy ul, .community-copy > .button, .contact-cta .socials, .footer-inner", kind: "rise", delay: 55 },
  ];

  for (const { selector, kind, delay = 0, stagger = 0 } of groups) {
    const siblingIndexes = new Map();
    for (const element of document.querySelectorAll(selector)) {
      const parent = element.parentElement;
      const index = siblingIndexes.get(parent) || 0;
      watch(element, kind, delay + Math.min(index, 4) * stagger);
      siblingIndexes.set(parent, index + 1);
    }
  }

  document.addEventListener("focusin", event => {
    let pending = event.target.closest('[data-scroll-state="pending"]');
    while (pending) {
      reveal(pending, true);
      pending = pending.parentElement.closest('[data-scroll-state="pending"]');
    }
  });

  reducedMotion.addEventListener("change", event => {
    if (!event.matches) return;

    for (const element of document.querySelectorAll('[data-scroll-state="pending"]')) {
      reveal(element, true);
    }
    observer.disconnect();
  });
}

