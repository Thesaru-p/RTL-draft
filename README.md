# Road to Legacy 3.0

Run `npm ci` once, then `npm start` and open [the local preview](http://127.0.0.1:3003/). The project uses HTML, CSS, JavaScript, and a React component for the organiser contacts. Startup builds the component with esbuild before launching the Node.js server. After editing [the contact cards](src/contact-cards.jsx), run `npm run build` to update an already running preview.

The [Optivio reference](https://optivio.framer.website/) informed the page structure, from the framed hero and university strip to the modular overview, programme tabs, FAQ, and final call to action. The supplied flyers informed the navy, electric blue, ice white, and orange palette. The [original RTL 2.0 site](http://127.0.0.1:3001/) informed the event copy. Archived sessions, speakers, organiser contacts, university participation, and supporters are explicitly identified as being from RTL 2.0. Add verified 3.0 dates, programme and registration details to `dist/index.html` when available.

Edit the content in `dist/index.html`, the hero and shared styles in `dist/styles.css`, the lower sections in `dist/sections.css`, and the menu in `dist/site.js` and session navigation in `dist/sessions.js`. Each archived session supports a URL fragment and keyboard navigation. The session illustrations come from the original RTL 2.0 site.

The local preview plays the original Optivio glyph animation through an HTML video element. The characters and motion are rendered into the video frames. [Optivio reference](https://optivio.framer.website/)

The handshake video loops automatically and follows the browser’s reduced-motion preference. The hero uses its navy gradient while the video loads or whenever motion is disabled. [hero-animation.js](dist/hero-animation.js)

Lower-page headings, cards, and photos reveal as they enter the viewport. Each plays once per load. Reduced-motion preferences keep the content static. [scroll-motion.js](dist/scroll-motion.js) · [sections.css](dist/sections.css)

The programme holds its featured panel in view and switches sessions as the visitor scrolls. Tabs and session links also select a panel. On short viewports or with reduced motion enabled, the tabs provide direct access without the sticky scroll sequence. [sessions.js](dist/sessions.js)

The sponsor logos loop horizontally just above the programme sessions. Hovering over the strip or moving keyboard focus to it pauses the loop. With reduced motion enabled, the single row can be scrolled manually. [sponsor-strip.js](dist/sponsor-strip.js)

## Hero prompt

Wide 2:1 raster background plate for a premium modern student technology event website. Deep near black midnight navy (#050914), cinematic contemporary editorial design. A broad sculptural ribbon surface formed from thousands of tiny cobalt fibre-optic points and faint etched lines, sweeping low from left edge bottom quarter to right edge mid-height, with a few vivid orange light traces (#ff7a24). Layered smooth perspective flowing out of frame, very clean and striking, subtle blue atmospheric light. Keep upper middle and center almost entirely clear, dark, and low contrast for a large text overlay. Not a real flyer. No signs, text, numbers, typography, logos, objects, people, holiday elements or graphic frames. Original abstract motion-design still, blue and amber are the only bright colors.


