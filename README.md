# Tamr

Static marketing site for Tamr — dates and qahwah, Abu Dhabi.

## Stack

Plain HTML, CSS and vanilla JavaScript. No framework, no dependencies, no build step.

- `index.html`, `menu.html`, `about.html`, `order.html` — the four pages
- `tamr.css` — all styles (custom properties, responsive down to 375px)
- `tamr.js` — scroll reveals, sticky nav, parallax, mobile menu, localStorage cart
- `assets/` — imagery and logo

## Run locally

Any static file server works, e.g.:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy (Render)

Deployed as a Render **Static Site**:

- Build Command: *(leave blank)*
- Publish Directory: `.`

`render.yaml` describes the same setup for Blueprint deploys.
