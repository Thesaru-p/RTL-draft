/*!
 * From Uiverse.io by cssbuttons-io - https://uiverse.io/cssbuttons-io/massive-mayfly-74
 * MIT License, Copyright (c) cssbuttons-io (cssbuttons.io)
 */
import { useLayoutEffect, useRef, useState } from "react";

const reveal = ".45s cubic-bezier(.65, 0, .076, 1)";
const theme = {
  background: "transparent",
  border: "0",
  borderRadius: "999px",
  outlineStyle: "none",
  padding: "0",
};

export function ContactCtaButton({ label }) {
  const face = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const expanded = hovered || focused;

  useLayoutEffect(() => {
    const link = face.current.parentElement;
    const previousStyles = Object.fromEntries(
      Object.keys(theme).map(property => [property, link.style[property]]),
    );
    Object.assign(link.style, theme);

    const focus = () => setFocused(link.matches(":focus-visible"));
    const blur = () => setFocused(false);
    link.addEventListener("focus", focus);
    link.addEventListener("blur", blur);
    focus();

    return () => {
      Object.assign(link.style, previousStyles);
      link.removeEventListener("focus", focus);
      link.removeEventListener("blur", blur);
    };
  }, []);

  return (
    <span
      ref={face}
      data-rtl-contact-cta
      aria-hidden="true"
      onPointerEnter={event => setHovered(event.pointerType !== "touch")}
      onPointerLeave={() => setHovered(false)}
      style={{
        position: "relative",
        display: "inline-grid",
        alignItems: "center",
        width: "12rem",
        minHeight: "3rem",
        fontSize: "inherit",
      }}
    >
      <span style={{
        position: "absolute",
        inset: "0 auto 0 0",
        width: expanded ? "100%" : "3rem",
        borderRadius: "999px",
        background: "var(--ice)",
        transition: `width ${reveal}`,
      }}>
        <span style={{
          position: "absolute",
          top: "calc(50% - .0625rem)",
          left: ".625rem",
          width: "1.125rem",
          height: ".125rem",
          background: expanded ? "var(--navy)" : "transparent",
          transform: expanded ? "translateX(1rem)" : "none",
          transition: `transform ${reveal}, background-color ${reveal}`,
        }}>
          <span style={{
            position: "absolute",
            top: "-.25rem",
            right: ".0625rem",
            width: ".625rem",
            height: ".625rem",
            borderTop: ".125rem solid var(--navy)",
            borderRight: ".125rem solid var(--navy)",
            transform: "rotate(45deg)",
          }} />
        </span>
      </span>
      <span style={{
        position: "relative",
        paddingInlineStart: "2.5rem",
        color: expanded ? "var(--navy)" : "var(--ice)",
        fontSize: "inherit",
        fontWeight: 700,
        textAlign: "center",
        textTransform: "uppercase",
        textDecoration: focused ? "underline" : undefined,
        textUnderlineOffset: ".16em",
        transition: `color ${reveal}`,
      }}>{label}</span>
    </span>
  );
}
