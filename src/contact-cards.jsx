/*!
 * From Uiverse.io by Prince4fff - https://uiverse.io/Prince4fff/slippery-baboon-37
 * MIT License, Copyright (c) Prince4fff (Prince)
 */
import { createRoot } from "react-dom/client";
import {
  AnimatedButtonLabel,
  contactButtonPalette,
  getStaticButtons,
  StaticButtonFaces,
} from "./animated-button";

const organisers = [
+  {
    name: "Dheeshana Alagiyawanna",
    image: "Dheeshana.webp",
  },
  {
    name: "Pasindu Mendis",
    image: "Pasindu.webp",
  },
  {
    name: "Oshadi Liyanage",
    image: "Oshadi.webp",
  },
  {
    name: "Umaya Walpola",
    image: "Umaya.webp",
  },
  {
    name: "Asiri Harischandra",
    image: "Harischandra.webp",
  },
  {
    name: "Hesanda Nimneth",
    image: "Hesanda.webp",
  },
];

function OrganiserCard({ organiser, index }) {
  const { name, image } = organiser;

  return (
    <li className="rtl-contact-card" style={{ "--card-index": index }}>
      <img
        className="rtl-contact-card__portrait"
        src={`assets/${image}`}
        width="72"
        height="72"
        alt=""
        loading="lazy"
        decoding="async"
      />
      <div className="rtl-contact-card__body">
        <h3>{name}</h3>
        <div className="rtl-contact-card__actions">
          {["Email", "Call"].map(action => (
            <a
              key={action}
              href="#"
              aria-label={`${action} ${name}`}
              aria-disabled="true"
              onClick={event => event.preventDefault()}
            >
              <AnimatedButtonLabel label={action} palette={contactButtonPalette} />
            </a>
          ))}
        </div>
      </div>
      <span className="rtl-contact-card__corner" aria-hidden="true">→</span>
    </li>
  );
}

function OrganiserContacts() {
  return (
    <details className="archive-contacts">
      <summary aria-label="Contact the RTL 2.0 organisers">
        <AnimatedButtonLabel label="Contact the RTL 2.0 organisers" />
      </summary>
      <ul className="contact-grid">
        {organisers.map((organiser, index) => (
          <OrganiserCard key={organiser.name} organiser={organiser} index={index} />
        ))}
      </ul>
    </details>
  );
}

const buttons = getStaticButtons();
createRoot(document.getElementById("organiser-contacts")).render(
  <>
    <OrganiserContacts />
    <StaticButtonFaces buttons={buttons} />
  </>,
);
