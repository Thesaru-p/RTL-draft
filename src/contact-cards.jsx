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
    email: "dheeshanaalagiyawanna@gmail.com",
    phone: "+94714835998",
  },
  {
    name: "Pasindu Mendis",
    image: "Pasindu.webp",
    email: "pasinduudana12m2@gmail.com",
    phone: "+94719367720",
  },
  {
    name: "Oshadi Liyanage",
    image: "Oshadi.webp",
    email: "liyanageoshadi99@gmail.com",
    phone: "+94702502890",
  },
  {
    name: "Umaya Walpola",
    image: "Umaya.webp",
    email: "umayawalpola@gmail.com",
    phone: "+94765408463",
  },
  {
    name: "Asiri Harischandra",
    image: "Harischandra.webp",
    email: "asiriharischandra33@gmail.com",
    phone: "+94705780911",
  },
  {
    name: "Hesanda Nimneth",
    image: "Hesanda.webp",
    email: "nhesanda@gmail.com",
    phone: "+94752069515",
  },
];

function OrganiserCard({ organiser, index }) {
  const { name, image, email, phone } = organiser;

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
          <a href={`mailto:${email}`} aria-label={`Email ${name}`}>
            <AnimatedButtonLabel label="Email" palette={contactButtonPalette} />
          </a>
          <a href={`tel:${phone}`} aria-label={`Call ${name}`}>
            <AnimatedButtonLabel label="Call" palette={contactButtonPalette} />
          </a>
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
          <OrganiserCard key={organiser.email} organiser={organiser} index={index} />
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
