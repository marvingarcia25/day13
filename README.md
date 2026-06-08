# Bon Voyage 🌍✈️

A single-page send-off card for friends heading out on a month-long trip:
a live countdown to departure, a photo gallery of memories, and a wall of
farewell messages.

## Customize it

1. **Departure date** — edit `DEPARTURE_DATE` at the top of `script.js`.
2. **Farewell messages** — edit the `FAREWELL_MESSAGES` array in `messages.js`.
3. **Photos** — drop image files into `images/` and list their paths in the
   `GALLERY_IMAGES` array in `messages.js`.

## Run it locally

No build step needed — just open `index.html` in a browser, or serve it:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy it

Push to GitHub and enable GitHub Pages on this repo (Settings → Pages →
deploy from the `main` branch), then share the link with your friend before
they leave!
