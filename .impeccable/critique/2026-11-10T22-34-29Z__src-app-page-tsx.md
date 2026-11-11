---
target: the landing page below the hero
total_score: 20
max_score: 36
na_heuristics: 7
p0_count: 1
p1_count: 2
target_identity: "file:/Users/pracht/dev/projects/lexhaiti-web-redesign/src/app/page.tsx"
target_fingerprint: "sha256:11c417c3fb4a55d1609c79adecbfcc4c72b526e0da5c2e89018e418923fb9626"
target_path: /Users/pracht/dev/projects/lexhaiti-web-redesign/src/app/page.tsx
timestamp: 2026-11-10T22-34-29Z
slug: src-app-page-tsx
---
Method: dual-agent (A: design review · B: detector + browser evidence). A's five load-bearing claims were re-verified in source by the parent before publication; all five hold.

Target: the LexHaïti landing page, everything below the hero (hero explicitly out of scope at the user's request). Sections reviewed: ExplorerSection, MoniteurRecentSection, ActualitesSection, UnderstandingSection, AppelContribution, PartenairesSection. Reviewed live at 1440 / 756 / 375, light and dark, FR and HT.

## Design Health Score

| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of System Status | 2 | Both data sections `catch {}` into the same branch. On API failure the Moniteur lead renders "0 numéros, du 19ᵉ siècle à août 2025." |
| 2 | Match System / Real World | 1 | `titleCase()` lowercases every proper noun in the sommaire — "alix didier fils-aimé", "l'artibonite", "(pnpps)" |
| 3 | User Control and Freedom | 3 | No way back up 3 300–5 600px except a FAB that overlaps card content on mobile |
| 4 | Consistency and Standards | 2 | Every section's h2 is the 13px eyebrow except UnderstandingSection, whose two 28px h2s make the least important band the loudest in the outline |
| 5 | Error Prevention | 3 | Actualités shows unlabelled `updated_at`: "Constitution… 1987 — 14 juin 2026" reads as an amendment date |
| 6 | Recognition Rather Than Recall | 2 | Explorer descriptions are `truncate`d — 3 of 4 clipped at 1440px, 4 of 4 in Kreyòl |
| 7 | Flexibility and Efficiency | n/a | Landing page; the efficiency path is the hero search, out of scope |
| 8 | Aesthetic and Minimalist Design | 3 | Real, earned restraint — but ~112px voids before the Moniteur mark and under "Devenir partenaire" |
| 9 | Error Recovery | 1 | No error state exists. "API down", "nothing published", "nothing recent" are one screen with no retry and no route out |
| 10 | Help and Documentation | 3 | UnderstandingSection is a good help surface — but 4 of its 10 links are decoys |
| **Total** | | **20/36** | **Acceptable (56%)** |

Heuristic 7 scored n/a. Applicable maximum 36.

## Design Specificity Verdict

About 70% authored, 30% borrowed — and the borrowed 30% is all at the end, where it does the most damage.

Specific and genuinely Haitian-legal: the Moniteur card's structure is borrowed from the artifact rather than a pattern library (masthead eyebrow, issue number set big, edition label, a literal sommaire with DÉCRET / ARRÊTÉ as typographic kickers). The Explorer list refused the four-icon-tile grid and became a hairline-ruled index with the shelf size where a decorative 01–04 used to be.

Category-interchangeable: PartenairesSection is a "Trusted by" logo wall (two tiles, hover:border-primary/40, group-hover:scale-[1.02]); AppelContribution is the dark CTA slab; a scroll-reveal `animate-in fade-in slide-in-from-bottom-2` on five blocks with NO prefers-reduced-motion guard (the only reduced-motion rule in globals.css covers .animate-marquee); an ArrowRight at the end of seven different links.

Deeper failure is evidentiary, not visual: Explorer counts ('498 articles', '2 047 articles', '1 288 textes') are hardcoded strings in ExplorerSection.tsx:27–36 (verified in source), while the Moniteur count on the next band is a live COUNT(*). Nothing distinguishes a measurement from a claim.

Deterministic scan: `impeccable detect` over page.tsx + all six sections returned [], exit 0 — zero findings. Overlay (port 8400, since stopped with --keep-inject) returned one advisory: em-dash-overuse, 9 in body text. Rule selects on `body`, so it includes the out-of-scope hero (8 em-dashes in source); discounted as attributed, though the six in-scope sections carry 20 em-dashes between them in source.

## Overall Impression

The page has an argument and no ending. It spends 2 400px building authority and 900px dismantling it: "Le projet est en construction.", then a headline claiming "Construit avec les institutions du droit haïtien" directly above a subtitle conceding the partnerships "sont en cours de discussion", under two logos that are an online-education academy and a leadership NGO — neither a legal institution. Peak-end: a first-time citizen and a sceptical clerk both leave on hedges.

Biggest opportunity is not visual: the one band built to prove the corpus is faithfully transcribed is the band visibly corrupting the Prime Minister's name.

## What's Working

1. The sommaire in MoniteurIssueCard — category kicker + N° in mono + title, three items with a "+N de plus" overflow so cards hold one height without lying about content. Set like a gazette's own table of contents.
2. The Explorer list's rejection of the icon grid — ~700px of decoration converted into a table of contents, hover carried by hover:bg-lavender alone with no left stripe (standing rule obeyed), shelf size in the slot the ordinal vacated.
3. Single-blue discipline in the token layer — --primary and --header the same navy, Drapo red fenced to the `national` token, --band a real step off paper. Measured light mode: ZERO contrast failures across 80 text elements at 1440 and 76 at 375.

## Priority Issues

[P0] Moniteur sommaire mangles proper nouns. titleCase() at MoniteurIssueCard.tsx:12 is `s.charAt(0).toUpperCase() + s.slice(1).toLowerCase()` (verified in source). Live: "Arrêté nommant le citoyen alix didier fils-aimé premier ministre", "les départements de l'ouest, de l'artibonite". One card's kicker renders the raw enum "resolution" lowercase beside "Décret"/"Arrêté"; the detector pass independently caught the matching console warning `[labels] no fr label for category "resolution"`. A clerk will not cite a database that cannot capitalise Artibonite. Fix: delete titleCase(), render s.title verbatim, add `resolution` to categoryLabel(). → /impeccable harden

[P1] The page ends on a retraction. Swap PartenairesSection above AppelContribution so the page closes on the invitation; rewrite the Partenaires headline to what is true ("Deux partenaires. Nous en cherchons d'autres."); replace "Le projet est en construction." with a statement of method; close the band with a provenance line instead of 112px of void. → /impeccable clarify

[P1] Explorer descriptions destroyed below 1440px and in Kreyòl at every width. ExplorerSection.tsx:68 is `flex-1 truncate` inside a fixed three-track row. Measured: 3 of 4 clipped at 1440 (scrollWidth 893/917/973 vs 792), ~4 words at 756px, ~3 at 375px, 4 of 4 in Kreyòl. These are the only place the legal taxonomy is explained, and the damage is worst in the language of the readers least likely to know it. Fix: line-clamp-2, drop the fixed title width, give the count its own track. → /impeccable adapt

[P2] Error and empty are the same state. Both sections catch {} into the zero branch; an outage renders "0 numéros, du 19ᵉ siècle à août 2025." above an empty state. Track failure separately; never print the count sentence with a 0. → /impeccable harden

[P2] The help panel is monolingual and partly fictional. home.understanding.* exists in neither fr.ts nor ht.ts (verified), so all 12 strings come from the component's hardcoded French fallback and stay French under lang=ht; faq/glossary/citing all point at /a-propos and report at /contact (verified). The six /comprendre/* links are real. → /impeccable clarify

## Persona Red Flags

Law student, 4-year-old Android, 375px: every Explorer description is a 3-word stub; Actualités dates are hidden sm:block so the section loses its "when" on her device; five unguarded entrance animations across 5 638px of scroll.

Judge's clerk needing a citation fast: "Constitution… 1987 — 14 juin 2026" reads as an amendment date; "alix didier fils-aimé" stops him; "Guide de citation" lands on /a-propos, same as "Glossaire" and "Questions fréquentes".

First-time citizen who doesn't know what Le Moniteur is: the band opens at 13px uppercase then goes straight to "Spécial 51" and "SOMMAIRE"; nothing says a law is not law until it appears here. She also meets "Aide" sitting in a column of article counts.

## Minor Observations

- Tap targets: 12 links under 44×44 at 1440, 8 at 375, all 24px tall with no vertical padding, concentrated in UnderstandingSection.tsx:73. Eleven are AAA-only misses; the mobile "Voir tous les textes" (ActualitesSection.tsx:106) is 20px and fails WCAG 2.2 AA 2.5.8.
- Dark mode: AppelContribution on its band measures 1.07:1, the Understanding card 1.05:1. Both survive only on a hairline; they need a real lightness step.
- Shipped sans is Albert Sans, not DM Sans (the parent's brief was wrong). Source Serif 4 is loaded and used nowhere below the hero.
- Keyboard focus is strong (~12:1) but the Explorer row's lavender hover fill never reaches focus-visible.
- .container is declared twice (globals.css and tailwind.config.ts); the config wins. Same root cause as the mobile header crowding measured separately.
- /api/auth/session fetches 5× per page load.
- Outside the design review: .env.local holds a plaintext Postgres connection string. It is gitignored and the Azure environment it names was deleted, but it is worth clearing off disk.

## Questions to Consider

1. The Explorer's count comes from a TypeScript array; the Moniteur's from the database. If a reader learned which was which, would they trust either?
2. If you deleted both closing sections and ended on the Understanding panel, would the page be weaker or stronger?
3. Which of these six sections would a clerk mid-hearing actually use? Probably none — he'd use the hero search. So are the six converting a citizen, reassuring an institution, or proving to a funder that the corpus exists?
