/**
 * Explainer content for /comprendre.
 *
 * These six pages answer the questions a reader arrives with before
 * they can use the corpus at all: when a law actually binds them, what
 * the number on it means, why a décret is not a loi, what Le Moniteur
 * does and does not contain, how we work, and what happens to a text
 * once it is abrogated.
 *
 * They live in git rather than in the database on purpose. They are
 * reference prose, not news: they change when the law or our practice
 * changes, which is rarely, and when they do change the diff should be
 * reviewable like any other change. Nothing here needs an editor UI,
 * and nothing here should be editable without review.
 *
 * Every factual claim about Haitian law carries a `cite` block naming
 * the article it rests on, linked into the corpus. If a claim cannot
 * be cited it does not belong on the page.
 */

export type Bilingual = { fr: string; ht: string }

export type Block =
  /** Section heading. */
  | { kind: 'h2'; fr: string; ht: string }
  /** Body paragraph. */
  | { kind: 'p'; fr: string; ht: string }
  /** Unordered list. Both languages must carry the same item count. */
  | { kind: 'list'; fr: string[]; ht: string[] }
  /**
   * A quotation from the corpus, with the reference it comes from and
   * a deep link to the article.
   *
   * `href` uses the reader's own `?article=` parameter, not a `#`
   * fragment. The article cards render lazily, so the element a
   * fragment would target does not exist at load; the parameter is
   * handled in LawDetail, which waits for the card, scrolls to it and
   * re-scrolls once content-visibility has settled the heights.
   */
  | { kind: 'cite'; ref: string; href: string; fr: string; ht: string }
  /** Aside: a caveat, a limit, or something easy to get wrong. */
  | { kind: 'note'; fr: string; ht: string }

export type Explainer = {
  slug: string
  title: Bilingual
  /** One sentence. Used on the index, in <meta>, and on link cards. */
  summary: Bilingual
  /** ISO date (YYYY-MM-DD) of the last substantive revision. */
  updated: string
  body: Block[]
  /** Slugs of the two or three explainers worth reading next. */
  related: string[]
  /**
   * False until a Kreyòl speaker has reviewed the translation. The
   * article view says so plainly in Kreyòl rather than passing an
   * unreviewed translation off as authoritative — on a legal corpus
   * that distinction matters more than the convenience.
   */
  htReviewed: boolean
}
