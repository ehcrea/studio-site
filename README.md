# ehcrea.com redesign (hand-built static site)

Planned home: https://studio.ehcrea.com (GitHub Pages from a public repo, CNAME file here), linked from the Carrd site ehcrea.com. Contact goes to the Carrd form at ehcrea.com/#contact.

- `index.html` – page content
- `style.css` – styles
- `app.js` – sun slider (Grachtje day frames), altimeter, engineering tools list, rocket launch
- `img/` – WebP images taken from the Grachtje, Rocket Knowledge, app sites and `content/` snapshots

Ideas behind it: the page is a climb from canal level to the Moon. Grachtje sits at the canal, Ship
Knowledge at sea level, Aircraft Knowledge at cruising altitude, Rocket Knowledge in orbit, and an
altimeter tracks the height while you scroll. Below that the page comes "back on Earth" for the
engineering tools, the App Store apps, 3D design and contact.

Preview locally: `python3 -m http.server` in this folder, then open http://localhost:8000/.

Not decided yet: where it is hosted (GitHub Pages with ehcrea.com pointed at it, or kept on Carrd as an
embed) and what replaces the Carrd contact form (now LinkedIn and Instagram buttons).

When Grachtje goes live, swap the "coming soon" lines (hero tag, Grachtje section, apps card) for the
App Store link.
