# DJ RIAN portfolio

Live website: [rian-portfolio-seven.vercel.app](https://rian-portfolio-seven.vercel.app/)

Responsive artist landing page based on the supplied DJ RIAN profile PDF, with locally hosted fonts, source artwork, stage-light animation, an image gallery and direct booking.

## Local preview

Requires Node.js 18 or later. No package installation or build step is needed.

```powershell
cd rian-portfolio
npm run dev
```

Open **http://localhost:4173**.

## Project files

- `rian-portfolio/dist/`: static website and source assets
- `rian-portfolio/serve.mjs`: local HTTP server
- `rian-portfolio/README.md`: implementation and run notes
- `PRODUCT.md`: product scope and source constraints
- `DESIGN.md`: implemented visual system
- `.impeccable/`: design brief, review notes and QA reports
- `DJ_RIAN_Profile_2_trang.pdf`: original reference

All artist information and artwork come from the supplied PDF. Image crops and origins are documented in `rian-portfolio/dist/assets/provenance.json`. Fonts include their OFL licenses.
