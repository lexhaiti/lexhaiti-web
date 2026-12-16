/**
 * Announcements for the "Actualités" band on the home page.
 *
 * ─────────────────────────────────────────────────────────────────────
 *  THESE FOUR ENTRIES ARE DRAFTS. Replace the text and the dates with
 *  the real announcements before this is published. They were written
 *  from things the repository can demonstrate — the Moniteur import,
 *  the répertoire, advanced search, the six explainers — so the band
 *  renders with something true in it, not so they ship as written.
 * ─────────────────────────────────────────────────────────────────────
 *
 * In git rather than in the database, and in a file of its own rather
 * than inside the component, for the same reason the explainers are:
 * this is prose, it changes rarely, and when it changes the diff should
 * be reviewable. Nothing here needs an editor UI.
 *
 * There is no `kind` and no badge. An entry classified itself twice —
 * once in a pill, once in its own first three words — and nothing
 * sorted, filtered or grouped by the classification. The announcement
 * is the sentence; write it so it says what it is about.
 */

export type Actualite = {
  /** Stable key. Also the slug, if these ever get pages of their own. */
  slug: string
  /** ISO date (YYYY-MM-DD) the announcement was made. */
  date: string
  title: { fr: string; ht: string }
  /** Where the card goes. Must resolve — a link is a promise. */
  href: string
}

export const ACTUALITES: Actualite[] = [
  {
    slug: 'moniteur-2024-2025',
    date: '2026-10-28',
    title: {
      fr: 'Les numéros du Moniteur de 2024 et 2025 sont transcrits et indexés, sommaire par sommaire.',
      ht: 'Nimewo Moniteur 2024 ak 2025 yo transkri epi endekse, somè pa somè.',
    },
    href: '/moniteur',
  },
  {
    slug: 'repertoire-moniteur',
    date: '2026-10-02',
    title: {
      fr: 'Le répertoire retrouve un numéro par année, par date de parution ou par texte publié.',
      ht: 'Repètwa a jwenn yon nimewo pa ane, pa dat parisyon oswa pa tèks pibliye.',
    },
    href: '/moniteur/repertoire',
  },
  {
    slug: 'recherche-avancee',
    date: '2026-09-12',
    title: {
      fr: 'La recherche avancée filtre par type de texte, par date de publication et par numéro du Moniteur.',
      ht: 'Rechèch avanse a filtre pa kalite tèks, pa dat piblikasyon ak pa nimewo Moniteur.',
    },
    href: '/recherche/avancee',
  },
  {
    slug: 'explications-droit',
    date: '2026-07-30',
    title: {
      fr: 'Six explications du droit haïtien accompagnent le corpus, en français et en kreyòl.',
      ht: 'Sis eksplikasyon sou dwa ayisyen an akonpaye kòpis la, an fransè ak an kreyòl.',
    },
    href: '/comprendre',
  },
]

/**
 * How long an announcement stays worth showing.
 *
 * A news band that stops being fed does not go quiet — it goes stale,
 * and a home page whose freshest item is two years old tells a visitor
 * the project was abandoned. Past this horizon the band renders
 * nothing and the page closes up behind it, which is a better failure
 * than an honest-looking date from another era.
 */
export const STALE_AFTER_MONTHS = 18

/**
 * The newest `limit` announcements, or none at all if even the newest
 * is past the staleness horizon.
 */
export function recentActualites(
  limit = 4,
  now: Date = new Date(),
): Actualite[] {
  const sorted = [...ACTUALITES].sort((a, b) => (a.date < b.date ? 1 : -1))
  if (sorted.length === 0) return []

  const newest = new Date(`${sorted[0].date}T00:00:00Z`)
  if (Number.isNaN(newest.getTime())) return []

  const horizon = new Date(now)
  horizon.setMonth(horizon.getMonth() - STALE_AFTER_MONTHS)
  if (newest < horizon) return []

  return sorted.slice(0, limit)
}
