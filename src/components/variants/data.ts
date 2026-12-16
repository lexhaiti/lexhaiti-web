// Shared vocabulary for the two landing-page HERO variants.
//
// DEVELOPMENT ONLY. Nothing here is imported by the production page;
// `src/app/variantes/page.tsx` is the only consumer and that route
// returns notFound() outside development.
//
// Narrow on purpose. The body of /variantes is the production page's own
// sections, imported unchanged — only the hero differs between the two,
// so only what a hero needs lives here.

/** One issue of Le Moniteur, as a hero needs it. */
export type IssueRow = {
  slug: string
  number: string
  publicationDate: string | null
  editionLabel: string | null
}

/** One legal text, as a hero needs it. */
export type TextRow = {
  slug: string
  title: string
  category: string
  /** in_force | abrogated | partially_abrogated | historique */
  status: string
  publicationDate: string | null
}

/** Live totals. Four digits are the normal case, not the exception:
 *  the published set is 34 today and 1 288 once the gate opens. */
export type Corpus = {
  texts: number
  issues: number
  /** The year of the oldest published text, read from the corpus itself. */
  earliestYear: string
  /**
   * Today, formatted once on the server and passed down. A hero that
   * calls `new Date()` in a client component renders one date during SSR
   * and possibly another on hydration, which React reports as a mismatch.
   */
  today: string
}

export type VariantData = {
  corpus: Corpus
  /** Most recent first. The register column shows the first. */
  issues: IssueRow[]
  /** Most recently published first. */
  texts: TextRow[]
  /** The named documents a reader arrives already looking for. */
  pillars: TextRow[]
  /** Set when the API could not be reached. */
  failed: boolean
}

// ---------------------------------------------------------------------------
// Status
// ---------------------------------------------------------------------------

/** The reading of a text's state, in the project's own words. */
export function statusLabel(status: string): string {
  switch (status) {
    case 'in_force':
      return 'En vigueur'
    case 'abrogated':
      return 'Abrogée'
    case 'partially_abrogated':
      return 'Partiellement abrogée'
    case 'historique':
      return 'Historique'
    default:
      return 'État inconnu'
  }
}

/**
 * True when the state is anything other than plainly in force.
 * Gold carries status in this project, so this is what gets tinted.
 */
export function statusIsQualified(status: string): boolean {
  return status !== 'in_force'
}

// ---------------------------------------------------------------------------
// Categories
// ---------------------------------------------------------------------------

const CATEGORY_FR: Record<string, string> = {
  constitution: 'Constitution',
  code: 'Code',
  loi: 'Loi',
  loi_constitutionnelle: 'Loi constitutionnelle',
  decret: 'Décret',
  arrete: 'Arrêté',
  resolution: 'Résolution',
  circulaire: 'Circulaire',
  acte_fondateur: 'Acte fondateur',
  proclamation: 'Proclamation',
  discours: 'Discours',
  convention: 'Convention',
  traite: 'Traité',
}

export function categoryFr(key: string): string {
  return CATEGORY_FR[key] ?? key.replace(/_/g, ' ')
}

// ---------------------------------------------------------------------------
// Titles
// ---------------------------------------------------------------------------

/**
 * The spoken name of a named document. A shortcut row is read at a
 * glance, and "Constitution de la République d'Haïti 1987" is not a
 * glance — it is the registered title, which belongs on the text's own
 * page. Anything not in the table keeps its title, truncated by the
 * layout rather than here.
 */
export function shortTitle(title: string): string {
  const t = title.toLowerCase()
  if (t.includes('constitution') && t.includes('1987')) {
    return 'Constitution 1987'
  }
  if (t.includes('code civil')) return 'Code civil'
  if (t.includes('indépendance')) return 'Acte de l’Indépendance'
  return title
}

// ---------------------------------------------------------------------------
// Dates and figures
// ---------------------------------------------------------------------------

const LONG = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

const WEEKDAY = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

/** "8 août 2025" — the form Le Moniteur itself uses. */
export function longDate(iso: string | null): string {
  if (!iso) return '—'
  const d = new Date(`${iso}T00:00:00Z`)
  if (Number.isNaN(d.getTime())) return '—'
  return LONG.format(d)
}

/** "vendredi 12 décembre 2026" — the register's own date line. */
export function weekdayDate(date: Date): string {
  return WEEKDAY.format(date)
}

/** "19 127" with a thin space, as French typography sets thousands. */
export function groupDigits(n: number): string {
  return n.toLocaleString('fr-FR').replace(/ | /g, ' ')
}

// ---------------------------------------------------------------------------
// Moniteur
// ---------------------------------------------------------------------------

/** "Numéro Spécial 51" */
export function issueName(issue: IssueRow): string {
  const edition = issue.editionLabel?.trim()
  const number = issue.number.trim()
  if (edition && number.toLowerCase().startsWith(edition.toLowerCase())) {
    return number
  }
  if (edition) return `${edition} ${number.replace(/^Spécial\s*/i, '')}`.trim()
  return number
}

/** Where a text lives in the reader. Singular: `/lois` is the index. */
export function textHref(slug: string): string {
  return `/loi/${slug}`
}

/** Where an issue lives. Left unencoded, as MoniteurIssueCard does it:
 *  next/link encodes the path itself, and encoding twice breaks the
 *  accented slugs (`…-no-spécial-51`). */
export function issueHref(slug: string): string {
  return `/moniteur/${slug}`
}
