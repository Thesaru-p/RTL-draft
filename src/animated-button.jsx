/*!
 * From Uiverse.io by doniaskima - https://uiverse.io/doniaskima/happy-turtle-32
 * MIT License, Copyright (c) doniaskima (doniaskima)
 */
import { Fragment, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ContactCtaButton } from "./contact-cta-button";

const motion = ".2s cubic-bezier(.87, 0, .13, 1)";
const pillRadius = "999px";
const layer = { gridArea: "1 / 1", fontSize: "inherit" };
const plate = { position: "absolute", inset: 0, borderRadius: pillRadius };
const pale = { front: "var(--ice)", ink: "var(--navy)", back: "var(--navy)", text: "var(--ice)" };
const orange = { ...pale, front: "var(--orange)", ink: "#230f04" };
const dark = { front: "var(--navy)", ink: "var(--ice)", back: "#164586", text: "#fff" };

export function AnimatedButtonLabel({ label, arrow, palette, menu = false }) {
  const face = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const active = hovered || focused;
  const text = arrow ? `${label} ${arrow}` : label;
  const words = text.split(/\s+/);
  const letterDelay = Math.min(0.1, 0.5 / Math.max(1, text.replace(/\s/g, "").length - 1));
  let index = 0;

  useLayoutEffect(() => {
    const control = face.current.parentElement;
    const shape = {
      borderRadius: pillRadius,
      borderColor: "transparent",
      outlineStyle: "none",
    };
    if (menu) shape.width = "56px";
    if (palette && getComputedStyle(control).position === "static") {
      shape.position = "relative";
    }
    const previousStyles = Object.fromEntries(
      Object.keys(shape).map(property => [property, control.style[property]]),
    );
    Object.assign(control.style, shape);

    const enter = event => {
      if (event.pointerType !== "touch") setHovered(true);
    };
    const leave = () => setHovered(false);
    const focus = () => setFocused(control.matches(":focus-visible"));
    const blur = () => setFocused(false);

    control.addEventListener("pointerenter", enter);
    control.addEventListener("pointerleave", leave);
    control.addEventListener("focus", focus);
    control.addEventListener("blur", blur);
    focus();

    return () => {
      Object.assign(control.style, previousStyles);
      control.removeEventListener("pointerenter", enter);
      control.removeEventListener("pointerleave", leave);
      control.removeEventListener("focus", focus);
      control.removeEventListener("blur", blur);
    };
  }, [menu, palette]);

  return (
    <span
      ref={face}
      data-rtl-button-label
      aria-hidden="true"
      style={{ display: "contents", pointerEvents: "none" }}
    >
      {palette && (
        <span style={{ ...plate, background: palette.back, overflow: "hidden" }}>
          <span style={{
            ...plate,
            background: palette.front,
            transform: active ? "translateY(100%)" : "none",
            transition: `transform ${motion}`,
          }} />
        </span>
      )}
      <span style={{
        display: "inline-grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        position: "relative",
        minWidth: 0,
        maxWidth: "100%",
        overflow: "hidden",
        verticalAlign: "middle",
        alignItems: "center",
        textAlign: "inherit",
        textTransform: palette ? "uppercase" : undefined,
        fontSize: menu ? ".62rem" : "inherit",
        lineHeight: "inherit",
      }}>
        <span style={{
          ...layer,
          display: "grid",
          placeItems: menu ? "center" : undefined,
          overflowWrap: "anywhere",
          color: palette?.ink,
          transform: active ? "translateY(100%)" : "none",
          transition: `transform ${motion}`,
        }}>
          {menu ? <span className="menu-bars" /> : text}
        </span>
        <span style={{ ...layer, color: palette?.text }}>
          {words.map((word, wordIndex) => (
            <Fragment key={wordIndex}>
              {wordIndex > 0 && " "}
              <span style={{ display: "inline-block", maxWidth: "100%", fontSize: "inherit" }}>
                {Array.from(word, (character, characterIndex) => {
                  const order = index++;
                  const offset = order % 2 === 0 ? "-15px" : "15px";
                  return (
                    <span key={characterIndex} style={{
                      display: "inline-block",
                      fontSize: "inherit",
                      textDecoration: focused ? "underline" : undefined,
                      textUnderlineOffset: ".14em",
                      opacity: active ? 1 : 0,
                      transform: active ? "none" : `translateY(${offset})`,
                      transition: `transform ${motion}, opacity .2s`,
                      transitionDelay: active ? `${order * letterDelay}s` : "0s",
                    }}>{character}</span>
                  );
                })}
              </span>
            </Fragment>
          ))}
        </span>
      </span>
    </span>
  );
}

export const contactButtonPalette = pale;

function paletteFor(control) {
  if (control.classList.contains("button-hot")) return orange;
  if (control.matches(".mobile-menu summary, .button-dark, .button-outline:not(.socials a)")) return dark;
  if (control.matches(".button, button")) return pale;
  return undefined;
}

export function getStaticButtons() {
  const controls = document.querySelectorAll(
    ".button, button, .mobile-menu summary, .mobile-menu nav a, .questions summary, .session-list a, .footer-base a",
  );
  return Array.from(controls, (control, key) => {
    const label = Array.from(control.childNodes)
      .filter(node => node.nodeType === Node.TEXT_NODE ||
        (node.nodeType === Node.ELEMENT_NODE && node.getAttribute("aria-hidden") !== "true"))
      .map(node => node.textContent)
      .join("").trim();
    const arrow = control.querySelector('[aria-hidden="true"]')?.textContent.trim();
    const menu = control.matches(".mobile-menu summary");
    const palette = paletteFor(control);
    if (!control.hasAttribute("aria-label")) control.setAttribute("aria-label", label);
    control.replaceChildren();
    return { control, key, label: menu ? label.toUpperCase() : label, arrow, palette, menu };
  });
}

export function StaticButtonFaces({ buttons }) {
  return buttons.map(({ control, key, ...face }) =>
    createPortal(
      control.matches(".nav-contact")
        ? <ContactCtaButton label={face.label} />
        : <AnimatedButtonLabel {...face} />,
      control,
      key,
    ),
  );
}
