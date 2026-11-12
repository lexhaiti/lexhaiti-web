# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Confirmed by the owner: **all groups, with legal practice first.** The ranking is
about whose needs win a conflict, not about who is welcome.

1. **Legal practitioners** — lawyers, judges, public administration. They arrive
   needing a specific provision and they need to be able to **cite it**: the
   exact article, the version in force, and the publication it comes from.
   When a design decision pits citability against simplicity, citability wins.
2. **Citizens** — people with no legal training who want to know what applies
   to them. They arrive from a search engine or a shared link, usually on a
   phone, and need plain-language entry points (glossary, FAQ, explainers).
3. **Students and teaching** — Haitian law faculties. They need the corpus to
   be structurally complete and navigable.
4. **Diaspora, press, NGOs** — they arrive through search engines and share
   single articles.

**Devices:** mixed, confirmed by the owner. Citizens arrive mobile, practitioners
work at a desk, and **both paths must be equally good** — neither is a courtesy
version of the other.

## Product Purpose

LexHaïti publishes the law of Haiti — the Constitution, the codes, ordinary
legislation, and *Le Moniteur*, the official gazette — in a form that can be
searched, linked, read and cited, free of charge and without an account.

It is a project of **Ayiti Dijital**, a nonprofit (Verein in Gründung).

Success is that somebody who needs to know what the law says can find the
provision, read it, and point someone else at it.

## Positioning

The mechanism a neighbouring site could not truthfully copy: **every text is
tied back to its source of publication.** Articles carry their issue of
*Le Moniteur*, amendments are recorded against the article they change, and the
scans behind them are part of the corpus rather than a footnote. The claim is
not "we have the laws" but "you can check where each one came from".

## Operating Context

- Readers arrive through search engines and shared links far more often than
  through the front door; individual articles are shareable URLs.
- The corpus is maintained by a small editorial team through a back office in
  the same application: import (JSON, legal texts, Moniteur issues), translation,
  amendment recording, risk review, user management and usage analytics.
- Moniteur issues come from scans whose filenames and folder years are not
  reliable; the printed issue governs the date.
- Editorial work and public reading share one codebase and one design system.

## Capabilities and Constraints

- **Bilingual FR/HT** throughout, via `src/i18n`. **French first, Kreyòl
  follows** (owner's decision): French is the working version, Kreyòl is caught
  up as capacity allows, and unreviewed Kreyòl may be published **with a visible
  notice**. FAQ, glossary and the six explainers are currently marked
  `htReviewed: false`.
- French is the language the laws are published in; Kreyòl is the language much
  of the audience reads. Both facts are permanent.
- Unpublished and draft rows must never reach an anonymous reader. Every public
  read-by-id or by-slug is gated on editorial status.
- Stack: Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS
  v4 bridged to a v3-style config, pnpm, Vitest. Hosting: Vercel. The API is a
  separate FastAPI service over Postgres.
- Dark mode is a first-class theme, not an afterthought.
- **Undecided:** whether WCAG 2.2 AA is a binding target. No accessibility
  standard has been stated by the owner. The code shows deliberate a11y work
  (landmarks, labelled inputs, real `:focus-visible`, an honest
  `prefers-reduced-motion` rule) without a declared commitment.

## Brand Commitments

- Name: **LexHaïti**. Operator: **Ayiti Dijital**.
- Palette is built on the Haitian flag: **navy** is the single action colour,
  **flag red (#D21034)** is the identity colour and the only red on the site,
  **gold** carries status and annotation (drafts, unreviewed Kreyol, editorial
  notices). Written down in `docs/DESIGN_SYSTEM.md`.
- Typography: **Albert Sans** for the interface, **Source Serif 4** for legal
  text. (An earlier version of this file said DM Sans; that was wrong, written
  from assumption rather than from `app/layout.tsx`.) Six sizes:
  12 / 14 / 16 / 20 / 28, plus display sizes above them.
- **No coloured left-border accents.** A standing instruction from the owner,
  given twice.

## Evidence on Hand

- The corpus itself: Constitutions, codes, ordinary legislation, jurisprudence,
  and digitised *Moniteur* issues with their scans.
- Usage analytics: an anonymous, cookieless event log (no IP, no user, no
  session, hour-truncated) plus Vercel Web Analytics.
- **Not evidence, do not present as fact:** the three corpus counts on the
  landing page ("498 articles", "2 047 articles", "1 288 textes") are hardcoded
  strings in `ExplorerSection.tsx`, not queries. The Actualités entries in
  `src/content/actualites.ts` are placeholder drafts awaiting the owner's own
  copy.
- There are no testimonials, no customers, no press quotes and no benchmarks.
  Future work must not invent any.

## Product Principles

1. **Citable before simple.** Where the two conflict, the practitioner's ability
   to quote a provision exactly wins. Simplicity is served by additional layers
   (glossary, explainers), never by removing provenance.
2. **Show the source.** Any claim about the law carries its publication trail.
3. **Free and unconditional.** No account, no paywall, no tracking of
   individuals.
4. **Two languages, one product.** Kreyòl lagging is a capacity fact, not a
   design decision; an unreviewed translation is labelled, never hidden and
   never silently presented as final.
5. **Both devices are the real one.** A phone reader and a desk reader get the
   same corpus, not a reduced version.

## Accessibility & Inclusion

No standard has been set by the owner; recorded as an open decision above.
Product-specific needs that are established:

- Readers in Haiti use phones on expensive or weak connections; page weight is
  a reader-facing concern, not only a performance metric.
- A large part of the audience reads Kreyòl more comfortably than French.
- Legal text is long-form reading, so measure, contrast and text scaling are
  core, not polish.
