# Bending Reality

Browser-based 10-slide presentation for the TRUE NORTH Snap Spectacles Hackathon project.

## Run

Open `index.html` in VS Code using Live Server or serve the folder with:

```sh
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Controls

- `Right Arrow` / `Space`: next slide
- `Left Arrow`: previous slide
- `Escape`: open or close slide overview
- `F`: fullscreen
- `Home`: first slide
- `End`: final slide

## Replace videos

Place demonstration MP4 files in `assets/videos/` and update `MEDIA` in `script.js`:

- `capture-demo.mp4`
- `texture-demo.mp4`
- `remix-demo.mp4`
- `compass-demo.mp4`
- `reprojection-demo.mp4`

The presentation automatically falls back to the designed placeholder when a file is absent.

## Spline title background

The published scene URL is configured directly on the `<spline-viewer>` element in `index.html`.

## Typography

Place licensed WOFF2 files here:

- `assets/fonts/BastardoGrotesk.woff2`
- `assets/fonts/NeueHaasUnica.woff2`

The stylesheet uses the exact font names first and provides Helvetica/Arial fallbacks until the font files are added.
