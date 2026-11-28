# DJ RIAN portfolio

Live website: [rian-portfolio-seven.vercel.app](https://rian-portfolio-seven.vercel.app/)

Portfolio based on the supplied two-page PDF. All artist facts and artwork come from that file; artwork crop provenance is recorded in `dist/assets/provenance.json`.

## Run locally

Requires Node.js 18 or later. No dependency installation or build step is needed.

```powershell
cd E:\profile-Rian\rian-portfolio
npm run dev
```

Open http://localhost:4173. The server listens on this computer only. Change the port with the `PORT` environment variable if needed.

## Source

- `dist/index.html`: content, navigation and gallery
- `dist/styles.css`: responsive visual system
- `dist/motion.js`: motion, menu, image viewer and copy phone interactions
- `dist/assets/`: original PDF, extracted artwork, cropped photographs and locally hosted fonts

Booking phone: 0896387033. The PDF supplies Facebook and TikTok display names only, so the page does not invent profile URLs.
