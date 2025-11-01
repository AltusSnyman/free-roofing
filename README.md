# Apex Roofing & Restoration

Modern, high-performance marketing website for Apex Roofing & Restoration built with [Astro](https://astro.build/), React, Tailwind CSS, and Framer Motion. Designed for fast load times, strong SEO, and a premium brand experience. Deploy-ready on Netlify.

## Quick start

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd <repo-directory>
   ```
2. **Install dependencies** (Node.js LTS recommended)
   ```bash
   npm install
   ```
3. **Start the development server**
   ```bash
   npm run dev
   ```
   Visit `http://localhost:4321` to preview the site.
4. **Create a production build**
   ```bash
   npm run build
   ```
   Preview locally with `npm run preview`.

## Features

- Astro + React hybrid architecture with Islands for interactive components.
- Tailwind CSS design system with custom tokens, gradients, and forms plugin.
- Framer Motion animations for hero reveal, service cards, carousels, and interactive sliders respecting reduced-motion settings.
- Netlify-ready forms (modal + page forms) with spam protection and modal quote triggers.
- Structured data for LocalBusiness, services, offers, reviews, and FAQs plus SEO-friendly metadata per page.
- Automatically generated `sitemap.xml` and `robots.txt` via `@astrojs/sitemap` (configured with canonical domain).
- Accessibility enhancements: semantic structure, skip link, focus states, keyboard-friendly carousels, and labelled form inputs.
- Responsive layout tested for desktop, tablet, and mobile.

## Deployment on Netlify

1. Push the repository to GitHub.
2. Create a new site on Netlify and connect the GitHub repository.
3. Use the default build command `npm run build` and publish directory `dist` (see `netlify.toml`).
4. Enable form notifications in Netlify if desired. No additional environment variables or secrets are required.

## Project structure

```
├── public/              # Static assets (favicon, manifest)
├── src/
│   ├── components/      # Layout, UI, and interactive components
│   ├── data/            # JSON data for services, reviews, FAQs
│   ├── layouts/         # Base layout with SEO/meta configuration
│   └── pages/           # Astro pages (home, services, pricing, etc.)
├── astro.config.mjs     # Astro configuration with Tailwind + sitemap integrations
├── tailwind.config.cjs  # Tailwind theme customisations and plugins
├── postcss.config.cjs   # PostCSS pipeline (Tailwind + autoprefixer)
├── netlify.toml         # Netlify build configuration
└── README.md            # Project documentation
```

## Scripts

- `npm run dev` – Start the local development server.
- `npm run build` – Generate a production build in `dist/`.
- `npm run preview` – Preview the production build locally.
- `npm run lint` – Placeholder for potential linting (update to your preferred tooling).

## Accessibility & performance

- Accessible modal quote form triggered site-wide with keyboard support.
- Responsive imagery with lazy-loading and optimised Unsplash sources.
- Lighthouse targets: ≥90 across Performance, Accessibility, Best Practices, and SEO.

## Analytics

A commented Google Analytics placeholder is included in `BaseLayout.astro`. Replace with your analytics snippet if required.

## License

Copyright © 2025 Apex Roofing & Restoration. All rights reserved.
