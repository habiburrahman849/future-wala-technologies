# Future Wala Technologies

A digital-agency website built by **Habib ur Rahman** for Future Wala Technologies. The idea is simple: help a shopkeeper or small team understand what can be built for their business, whether that means starting an online store, replacing a manual workflow with software, or automating repetitive work.

## What is inside

- Three service areas: e-commerce, software development, and AI & automation.
- A goal selector that pre-fills the project brief with the selected service.
- A browser-side project brief form with validation and a downloadable text file.
- A practical three-step project process and a link to the [Future Wala PK Academy](https://www.youtube.com/@FutureWalaPK).
- Responsive design, keyboard-friendly navigation and animations that respect reduced-motion preferences.

This repository contains the front-end website snapshot, not the later full-stack client portal. The project brief is created on the user's device; it is not sent to a server. There is no live checkout, customer account system, payment collection or CRM integration in this version.

## Available versions

- **Main branch:** the December 2, 2026 front-end landing-page implementation described below.
- **[December 16 UI prototype](https://github.com/habiburrahman849/future-wala-technologies/tree/ui-preview-2026-12-16/previews/2026-12-16):** a newer source preview with six example services, animated category switching, package comparison and Free Tools coming soon. The prototype builds independently. Example price amounts have been removed from the public copy; pricing displays "Quote required".

The full later Next.js/Windows project has not yet been synchronized to this repository. Neither the main landing page nor the prototype contains the complete production checkout, authentication, account or administration system.

## Tech stack

React 19 · Vite 7 · GSAP / ScrollTrigger · Framer Motion · CSS

## Getting started

Use Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/habiburrahman849/future-wala-technologies.git
cd future-wala-technologies
npm ci
npm run dev
```

Open the local URL printed by Vite. Build the static site with `npm run build` and serve the output locally with `npm run preview`.

## Source layout

- `main.jsx` — service content, page structure, animations, goal selector and brief form.
- `styles.css` — site layout, visual design and responsive rules.
- `assets/shop-to-online.webp` — homepage illustration.
- `index.html` — HTML entry point.

## Development notes

The next stage is to connect inquiries to a real business inbox and build out the service pages. Useful free tools for online sellers are planned, but those tools are not implemented in this version.

**Developed by Habib ur Rahman** · Future Wala Technologies · [YouTube](https://www.youtube.com/@FutureWalaPK)
