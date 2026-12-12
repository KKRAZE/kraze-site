# KRAZE Site

Static marketing site for KRAZE: practical digital, automation, social media, delivery and AI solutions.

## Pages

- `index.html`: homepage (intro, hero, stats, services, process, about, contact)
- `why-you-need-us.html`: why-you-need-us page

Service cards on the homepage link to the contact section until separate service pages exist.

## Files

- `style.css`: main styles, light and dark theme tokens
- `decor.css` / `decor.js`: decorative layer (grain, scroll progress bar, section rules, button shine). Load after `style.css` on every page.
- `assets/`: images (`kraze-banner.png`, `kraze-mark.svg`, `kraze-logo.png`, `placeholder.txt`)
- `assets/kraze-mark.svg`: the KRAZE mark. It is drawn with `mask` + `currentColor`, so it takes the text colour of its surroundings (light or dark theme) and needs no filters.

## Run locally

No build step. Serve the folder with any static server:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Add a page

1. Copy an existing page as a starting point.
2. Link `style.css` and `decor.css`, and load `decor.js` before `</body>`.
3. Add the page to the nav and footer in every page.

## Brand

- Tagline: "Build smarter. Work simpler."
- Contact: hello@kraze.co
