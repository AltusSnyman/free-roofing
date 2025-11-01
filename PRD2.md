# Product Requirements Document (PRD 2) — Generic Astro Marketing Template

## 1. Summary
- **Product:** Reusable marketing website template built with Astro, React islands, Tailwind CSS, and Framer Motion.
- **Objective:** Provide a flexible foundation for service-oriented businesses to launch high-quality websites fast, with minimal engineering lift.
- **Primary Outcome:** Deliver a customizable codebase supporting rapid branding, content updates, and reliable lead capture.

## 2. Target Users & Use Cases
- **Business owners / marketing teams** needing modern web presence.
- **Agencies / freelancers** wanting a repeatable stack for multiple clients.
- Use cases include local services (roofing, HVAC, legal, wellness), consultants, and premium B2B offerings requiring hero storytelling + trust sections.

## 3. Success Metrics
- Time-to-launch for new brand ≤ 5 engineering days.
- Lighthouse ≥ 90 across core scores at launch.
- Built-in form conversion > X% (define per project) thanks to clear CTAs and minimal friction.

## 4. Scope & Features
1. **Theming & Branding**
   - Centralized Tailwind tokens for colors, typography, spacing.
   - Swappable logo, favicon, OpenGraph imagery.
   - Structured layout components supporting gradient backgrounds, cards, and glows.

2. **Content System**
   - JSON-driven data for services, testimonials, FAQs, pricing.
   - Markdown-ready sections (optional) for longer-form content if needed.
   - Shared layout handling page metadata, canonical URLs.

3. **Navigation & Pages**
   - Standard routes: Home, Services overview + detail pages, Pricing, About, Reviews/Testimonials, Contact, Legal, 404.
   - Optional modules: Case studies, blog, resources landing pages.

4. **Lead Capture**
   - Accessible Netlify (or provider-agnostic) forms with spam honeypot.
   - Modal quote form and dedicated contact page.
   - CTA components for solid/outline/sticky usage.

5. **Interactions & Motion**
   - Framer Motion snippets for hero entrance, card hover, reveal on scroll, carousels.
   - Before/after slider, accordion, testimonial carousel, process steps.
   - Respect `prefers-reduced-motion` throughout.

6. **SEO & Analytics**
   - Per-page meta, OG/Twitter tags, JSON-LD for LocalBusiness/Service/FAQ.
   - Sitemap and robots generated via Astro integration.
   - Placeholder analytics snippet; instructions for providers (GA4, Plausible).

7. **Performance & Accessibility**
   - Lazy-loaded, size-constrained images.
   - Skip-link, keyboard navigation, focus styles, semantic headings.
   - Build optimized via Astro static output.

## 5. Technical Stack
- Astro (static output)
- React components (islands) for interactive widgets
- Tailwind CSS + autoprefixer; optional forms plugin
- Framer Motion for animations
- Netlify (default deployment) but compatible with other static hosts

## 6. Customization Workflow (Checklist)
1. Update brand tokens (colors, fonts) in `tailwind.config.cjs`.
2. Swap logo, favicon, manifest entries.
3. Replace copy and business info in `src/data/*` and relevant pages.
4. Upload/replace imagery; ensure alt text accuracy.
5. Adjust CTAs, pricing, FAQ entries through JSON.
6. Run `npm run build`, audit Lighthouse & axe.
7. Configure forms and deploy (Netlify or chosen host).

## 7. Risks & Mitigations
- **Content bottlenecks:** Provide content templates; use placeholders to prove layout early.
- **Inconsistent imagery:** Supply guidance for Unsplash queries/resolutions.
- **Performance regressions from heavy media:** Enforce width/quality query params; document best practices.
- **Vendor lock-in (Netlify forms):** Abstract form handling to data attributes; document alternatives (Formspree, serverless functions).

## 8. Timeline Template
| Phase | Duration | Notes |
| --- | --- | --- |
| Discovery | 1–2 days | Gather brand assets, sitemap, goals |
| Implementation | 3–4 days | Theme updates, content population, imagery |
| QA & Polish | 1–2 days | Cross-browser, performance, accessibility |
| Launch | 0.5 day | Domain DNS, deployment, monitoring setup |

## 9. Open Items
- Decide on optional CMS integration for non-technical editors.
- Evaluate multi-language support requirement.
- Consider packaging as an Astro starter for distribution.

---
Use `PRD2.md` as a generic blueprint when onboarding new clients or industries while keeping the same technology stack and design system.
