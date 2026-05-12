# Rathore Interiors Website

Modern Next.js website for Rathore Interiors with conversion-focused pages, lead capture, SEO setup, and deployment/operations runbooks.

## Tech Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS
- Nodemailer (lead email notifications)
- Zod (request validation)

## Local Development
1. Copy `.env.example` to `.env.local`.
2. Fill SMTP and analytics variables.
3. Run:
   - `npm install`
   - `npm run dev`

## Project Highlights
- Multi-page marketing site:
  - Home, About, Services, Portfolio, Process, Testimonials, FAQs, Contact
  - Local SEO city pages under `/city/[slug]`
- Lead funnel:
  - Contact form -> `/api/contact` -> email notifications
  - WhatsApp CTA in contact and footer
- SEO:
  - Metadata, `robots.ts`, `sitemap.ts`
- Analytics:
  - GA4 + Microsoft Clarity script hooks

## Operations Docs
- Discovery and baseline: `docs/discovery-audit.md`
- UX/UI specification: `docs/ux-ui-spec.md`
- Deployment: `docs/deployment-runbook.md`
- KPI and management rhythm: `docs/operations-kpi.md`

## Deployment
- Recommended: Vercel linked to GitHub.
- CI quality checks: `.github/workflows/ci.yml`.
