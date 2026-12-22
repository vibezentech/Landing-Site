# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Nepali business owners looking for a partner to build or improve their digital presence — a website, mobile app, custom software, UI/UX design, or digital marketing. They may arrive with an early idea or an existing site/app and want to understand what Vibezen Technology offers before getting in touch.

## Product Purpose

Single-page marketing site for Vibezen Technology (Nepal). It introduces the company, its five services, its working approach and how to contact the team. Success is a qualified project enquiry by phone, email, or the prepared email draft from the contact form.

## Positioning

A local digital partner for businesses in Nepal that brings design, technology and marketing together — "Local understanding. Big-picture thinking."

## Operating Context

Visitors browse on phone or desktop, jump between sections via the fixed navigation, expand service details, view testimonials and FAQs, and then call, email, visit Facebook, or fill in the project enquiry form. There is no logged-in area or transactional workflow.

## Capabilities and Constraints

- Static single-page site with no backend or form submission API; the contact form validates name and contact field, then opens the visitor's email app with a prefilled `mailto:` draft.
- Editable company copy, services, steps, testimonials and FAQs are centralized in `src/data/content.ts`.
- The testimonials, names and review photos are illustrative examples and must be replaced with genuine, approved client feedback before publishing.

## Brand Commitments

- Name: Vibezen Technology; tagline: "Your ideas, built for what's next."
- Voice: plain, approachable, local, and direct.
- Brand mark: `public/vibezen-mark.svg`; logo lockup in `src/components/Logo.tsx`.

## Evidence on Hand

- Company contact details in `src/data/content.ts`: phone `9746230853`, email `Info@vibezentechnology.com`, Facebook page.
- Local Nepal photography in `public/images/`: `kathmandu-team.jpg`, `kathmandu-market.jpg`, `nepal-handicrafts.jpg`, `pokhara.jpg`.
- No verified client reviews, case studies, or performance metrics on hand; current testimonials are illustrative examples, not verified client feedback.

## Product Principles

- Make the next step obvious and low-friction for a Nepali business owner with an idea.
- Describe services concretely, with examples of what each one covers.
- Never present illustrative examples as verified client proof.
- Ground the work in local understanding rather than generic overseas assumptions.

## Accessibility & Inclusion

No formal accessibility standard established. The implementation includes a skip-to-content link, focus management for in-page navigation, ARIA attributes on interactive sections, and reduced-motion support.
