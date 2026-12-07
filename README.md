# Zone Group Elevators

Faqja zyrtare e **Zone Group Elevators** — instalim, mirëmbajtje, modernizim dhe servis
profesional i ashensorëve për ndërtesa banimi, objekte komerciale dhe publike.

Site is fully in Albanian for visitors; code, comments and this README are in English.

---

## Before you publish

Three things in **`content.js`** are placeholders. Replace them first:

| Constant | Current value | What to do |
|---|---|---|
| `DISPLAY_PHONE` / `CALL_PHONE` | the Zone Real Estate line | swap for the Zone Group Elevators number |
| `EMAIL` | `info@zonegroupelevators.com` | set the real inbox — the quote form sends here |
| `SISTER_BRAND.url` | `https://zonerealestate.net` | confirm or remove the footer link |

Also confirm the three claims in `HERO.facts` (coverage, number of service areas,
`Brenda 24 orëve`) and the opening hours in `HOURS` — they're commitments, not copy.

---

## Running it

Static HTML, CSS and JS. No build step, no dependencies, no framework.

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```

Open `index.html` directly and everything works too, except Google Fonts if you're
offline (the page falls back to Georgia / system sans).

### One-file version

`zone-group-elevators.html` is the whole site — stylesheet, scripts and all eight
illustrations as data URIs — folded into a single 206 kB file. Double-click it and
it runs, with no server and no sibling files. Handy for previewing or sending to
someone.

The multi-file version is the source of truth. After editing, rebuild it:

```bash
python3 tools/build-single-file.py
```

### Deploying to GitHub Pages

Push to `main`, then Settings → Pages → deploy from `main` / root. For a custom
domain, add a `CNAME` file at the repo root containing just the domain.

---

## Files

```
index.html      structure only — the skeleton every section is poured into
content.js      ALL Albanian copy, contact details and the service catalogue
script.js       page builder: renders every section from content.js
motion.js       motion engine: arrival reveal, scroll velocity, shaft indicator
style.css       design tokens + every component
images/*.svg    the illustrations
tools/          the SVG generator, and the single-file builder

zone-group-elevators.html   generated: the whole site in one file
```

### Changing content

Everything a visitor reads lives in **`content.js`** — navigation, headings,
buttons, form labels, placeholders, validation messages, footer. You should not
need to open `script.js` or `motion.js` to change wording.

To add a service, append an object to `SERVICES`. Give it a `category` (a new one
adds a new filter button automatically), an `icon` key from the `ICONS` map in
`script.js`, a `lead`, a `body` and a list of `points`. The card, the filter count
and the detail panel all follow.

### Changing colours

Every colour is a token in the `:root` block at the top of `style.css`. Change the
token, not the component.

**The palette is five values.** Nothing in the stylesheet may introduce a sixth hue —
every other token is a tint or shade of these:

| Token | Hex | Role |
|---|---|---|
| `--bg` | `#0C1117` | page ground |
| `--surface` | `#151D25` | cards, panels, form, modal |
| `--primary` | `#6F9FBC` | accents, CTAs, eyebrows, the floor indicator |
| `--secondary` | `#BCD4E3` | highlights, metal sheen, hairlines, bullets |
| `--text` | `#F2F5F7` | body and headings |

Derived, so the palette still holds:

| Token | Hex | Derived from |
|---|---|---|
| `--surface-2` | `#1E2833` | one step of elevation above the surface |
| `--depth` | `#1B3A4E` | primary taken almost to black, ambient field only |
| `--primary-deep` / `--primary-lift` | `#4A7591` / `#8FB6CE` | the two ends of the metal gradient ramp |
| `--text-mid` / `--text-dim` | 66% / 55% of text | body copy and small labels |
| `--glass` / `--glass-edge` / `--glass-lit` | secondary and primary at low alpha | card fills, hairlines, hover borders |
| `--plate-*` | the palette inverted | the light process band |

Two rules worth keeping if you edit this:

- **Dark text only sits on the light half of the ramp.** `#0C1117` on `--primary`
  is 6.6:1; on `--primary-deep` it is 3.8:1 and fails. That is why solid buttons run
  `--primary-lift → --primary` and stop there.
- **`--danger` (`#E2705C`) is the one deliberate exception.** An invalid field has to
  be unmistakable and a blue error state is not. It is never decorative, and never
  the only signal — the message says what is wrong as well.

The process section (`.band--plate`) re-points the same tokens to dark-on-light
values inside its own scope, so shared components work there without a second set
of rules. If you add a token, add it there too.

### Regenerating the illustrations

The artwork is generated line art, not stock photography — it stays crisp at any
size, weighs about 4 kB each, and reads as a technical drawing. Geometry lives in
`tools/make-images.py`:

```bash
python3 tools/make-images.py
```

To swap in real photographs later, drop them in `images/` and point the `image`
keys in `content.js` at them. Nothing else needs to change.

---

## The quote form

There is no server behind this site, so the form does the honest thing: it
validates in Albanian, assembles the request, and hands it to the visitor's own
mail app or WhatsApp with every field already filled in. Nothing is silently
dropped and nothing pretends to have been sent.

If you later add a backend, the place to change is `initForm()` in `script.js` —
post `composeRequest(values)` and keep the same success panel.

---

## Relationship to Zone Real Estate

Built as a sibling to [zone-real-estate](https://github.com/blertahajdiniazemi/zone-real-estate),
deliberately sharing its DNA:

- same type system — Fraunces display, Outfit body, DM Mono for data and microtype
- same 1180px shell, spacing rhythm and section structure
- same components — glass cards, pill buttons, sticky glass header, filter bar,
  scroll-reveal, modal detail panel, contact-led footer
- same responsive behaviour and reduced-motion handling

What's different, on purpose:

- **Palette.** Molten aubergine and magenta become graphite and steel blue: a cool,
  engineered five-value palette in place of a warm one.
- **Motion rule.** That site flows *down and to the right* like liquid. This one
  travels *up*: ambient light climbs the shaft, content rises and stops level,
  sheens run down metal as the car passes.
- **No deformation.** Nothing wobbles, blobs or bounces here. Corners hold their
  radius, the reveal has no overshoot — a lift that bounced at the floor would be
  a broken lift. Precision is the brand.
- **Signature.** The liquid gauge becomes a working floor indicator: the car tracks
  your scroll, the readout names the section you're on, and every landing tick is a
  jump link.

---

## Accessibility and performance

- Keyboard: skip link, visible focus rings, cards operable with Enter/Space,
  Escape closes the modal and the menu, focus returns to the card on close.
- `prefers-reduced-motion`: all animation stops, the ambient field dims, the car
  panel doors stay open and nothing is left invisible.
- Every image has alt text; every form control has a label.
- No framework, no bundler, no build step. About 128 kB of HTML, CSS and JS
  uncompressed (~25 kB gzipped), plus the fonts and ~34 kB of SVG.

## Browser support

Current Chrome, Firefox, Safari and Edge, desktop and mobile. `backdrop-filter`
degrades to a flat background on older engines without breaking layout.

## Languages (SQ / EN) and Zone Group navigation

Albanian stays the default; English is built in and needs no setup, service or build step.

- **Switching:** the SQ / EN switch sits in the Zone Group bar at the top of the page and in the group band at the bottom. The English page can also be opened directly: `https://elevators.zonegroup-ks.com/?lang=en`.
- **Remembered everywhere:** the choice is kept in the address (`?lang=en`), in a cookie shared by every `*.zonegroup-ks.com` site, and in localStorage. Every link to another Zone Group website carries the language, so visitors continue in the same language from site to site.
- **Zone Group bar:** the bar above the site header links back to the main website and opens a panel with all 14 companies by field; this company is marked "You are here".
- **`i18n/en.js`** is this site's English dictionary (exact Albanian text → English). When you change or add Albanian text in the HTML or content files, update the same sentence there; any text not listed stays in Albanian on the English page.
- **Form messages** (the email or WhatsApp text the form prepares) are written in the visitor's language.
- **`zone-group-elevators.html`** (the single-file version) was rebuilt with `tools/build-single-file.py`, which now also inlines `zg/` and `i18n/en.js`. Re-run it after editing the site, as before.
- **`zg/`** holds the shared Zone Group files (`zg-i18n.js` language engine, `zg-nav.js` group bar and company panel, `zg.css`). They are identical in all 15 repositories; if you ever change them, copy the same files to every repository.

## License

Copyright © 2026 Zone Group. All rights reserved.

This is not open-source software. The code, text, images and design in
this repository and on the website built from it may not be copied,
modified, redistributed or reused, in whole or in part, without written
permission from Zone Group. See [`LICENSE`](LICENSE) for the full terms.

To request permission, write to info@zonegroup-ks.com.
