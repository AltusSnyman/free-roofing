# Product Requirements Document (PRD)

## Project Overview
- **Product Name:** TBD (New Roofing or Trades Services Marketing Site)
- **Goal:** Launch a modern, high-performing marketing website leveraging the Apex Roofing codebase as a template. Deliver brand credibility, lead-generation funnels, and easy reuse for future verticals.
- **Stakeholders:**
  - Product / Project Owner
  - Brand & Content Team
  - Engineering (Astro / Frontend)
  - QA / Accessibility Reviewer
  - Deployment / DevOps (Netlify or equivalent)

## Success Metrics
- Lighthouse scores ≥90 across Performance, Accessibility, Best Practices, SEO on launch pages.
- Lead generation: form submissions or call clicks increase by X% vs current baseline (define per project).
- Time-to-launch for new brand ≤ 2 weeks from kickoff using template.

## Audience & Needs
- **Primary:** Homeowners or business facility managers seeking roofing / trade services in local market.
- **Secondary:** Insurance adjusters, property managers, partners requiring proof of capability.
- Needs include trust signals, service clarity, transparent pricing, fast contact options, mobile-first experience.

## Functional Requirements
1. **Brand Theming**
   - Swappable color tokens, typography, imagery in Tailwind & data JSON.
   - Updateable logo SVG and favicon.

2. **Content Management**
   - Services, pricing, FAQs, testimonials stored in `/src/data/*.json` for quick edits.
   - Structured data auto-generates from JSON (LocalBusiness, Services, FAQ, Reviews).

3. **Pages & Routing**
   - Core routes: `/`, `/services`, `/services/<slug>`, `/pricing`, `/about`, `/reviews`, `/contact`, `/privacy`, `/terms`, custom 404.
   - Optional additional routes: blog, resources, case studies (future scope).

4. **Components & Interactions**
   - Hero with CTA + imagery + animated stats (Framer Motion).
   - Service cards grid, testimonials carousel, FAQ accordion, process timeline, before/after slider.
   - Modal quote form accessible across site.

5. **Lead Capture & Forms**
   - Netlify Forms integration with hidden `form-name` inputs.
   - Modal + dedicated contact page forms; optional scheduling embed.

6. **SEO & Accessibility**
   - Per-page `<title>`, `<meta>` descriptions, canonical URLs.
   - OpenGraph/Twitter tags, JSON-LD injection via `BaseLayout`.
   - Skip links, keyboard navigation, labeled form controls, focus styles, reduced-motion support.

7. **Performance**
   - Lazy-loaded Unsplash images with `?auto=format&fit=crop&w=...` params.
   - Astro islands for interactive components; no blocking scripts.
   - Preconfigured Tailwind + autoprefixer pipeline.

8. **Deployment**
   - Netlify build via `npm run build`, publish `dist/`.
   - `netlify.toml` default config; README quick start steps.

## Non-Functional Requirements
- Compatible with Node LTS, npm install on Windows WSL.
- Code style: TypeScript optional; currently JS + JSX + Astro.
- Ensure minimal third-party dependencies; no external UI kits.
- Documented customization steps in README/PRD.

## Customization Checklist for New Brand
1. Replace logo SVG and favicon in `/src/components/Logo.svg` and `public/favicon.svg`.
2. Update brand copy, contact info, service area in `/src/data` and `BaseLayout` structured data.
3. Swap imagery: hero `media.src`, service hero/gallery entries, before/after slider images.
4. Adjust Tailwind theme tokens in `tailwind.config.cjs` for brand colors/typography.
5. Update CTA labels, pricing cards, FAQs, testimonials via JSON.
6. Regenerate sitemap (`npm run build`), review structured data via Schema validator.
7. QA for responsive layouts, animation reduced-motion behavior, accessibility (axe/Lighthouse).
8. Deploy to Netlify, configure domain + form notifications.

## Open Questions / Future Enhancements
- Do we need a CMS hook (e.g., Contentful, Sanity) for non-developer updates?
- Should we add blog/case-study templates as optional modules?
- Consider multi-language support if expanding beyond single region.
- Add analytics integration guidance (GA4, Plausible) beyond placeholder.

## Timeline (Suggested)
| Phase | Duration | Activities |
| --- | --- | --- |
| Discovery & Brand Alignment | 2–3 days | Gather content, imagery, palette, messaging |
| Implementation | 4–6 days | Update data/theme, integrate assets, tweak layout |
| QA & Refinement | 2 days | Cross-device testing, performance, accessibility |
| Launch | 1 day | DNS, Netlify provisioning, final verification |

## Risks & Mitigations
- **Content gaps** delaying launch → pre-fill template with placeholders & provide content checklist.
- **Image licensing** → use Unsplash-approved or client-supplied assets; document sources.
- **Animations affecting performance** → ensure Framer Motion respects `prefers-reduced-motion` and remains subtle.
- **Form deliverability** → configure Netlify notifications / CRM integrations early.

---
Use this PRD as the starting point for each new brand adaptation. Update the Audience, Success Metrics, and Timeline sections per project and track open questions in Issues.
