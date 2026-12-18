import { formatLongDate } from '@/lib/format/date'

/** "Modifié par <law> art. N" + the in-force status badge, rendered
 *  on its own line between the article header and the article text. Pure
 *  presentation — the parent decides whether to render it based on
 *  whether the article actually has source-amendment metadata. */
export function ModifiedByLine({
  sourceAmendmentSlug,
  sourceAmendmentTitleFr,
  sourceAmendmentTitleHt,
  sourceAmendmentArticleNumber,
  effectiveFrom,
  lang,
}: {
  sourceAmendmentSlug: string | null
  sourceAmendmentTitleFr: string | null
  sourceAmendmentTitleHt: string | null
  sourceAmendmentArticleNumber: string | null
  effectiveFrom: string | null
  lang: 'fr' | 'ht'
}) {
  const isFr = lang === 'fr'
  const title =
    (isFr
      ? sourceAmendmentTitleFr
      : sourceAmendmentTitleHt || sourceAmendmentTitleFr) ?? null
  if (!title) return null

  // "2012-06-19" → "19 juin 2012" / "19 jen 2012". The version before
  // this one passed ``isFr ? 'fr-FR' : 'fr-FR'`` to Intl — both branches
  // identical — so a Kreyòl reader was shown a French month name
  // ("19 JUIN 2012") while the version pill one line above, which uses
  // this same helper, correctly said "19 jen 2012". It also parsed with
  // ``new Date()``, which reads a bare ISO date as UTC and prints it in
  // the reader's zone: west of Greenwich that shows the day before, and
  // server and client can disagree. ``formatLongDate`` reads the string
  // itself, so neither happens, and it returns a non-ISO value unchanged
  // exactly as the old catch-branch did.
  const formattedDate = formatLongDate(effectiveFrom, lang) || null

  const href = sourceAmendmentSlug
    ? sourceAmendmentArticleNumber
      ? `/loi/${sourceAmendmentSlug}?view=article&article=${encodeURIComponent(sourceAmendmentArticleNumber)}`
      : `/loi/${sourceAmendmentSlug}`
    : null

  return (
    // Own line, left aligned, directly under the article number and
    // above the article text. That is the order the real Légifrance
    // uses on a Code civil article (checked 18.12.2026 on art. 1240):
    // number, in-force badge, "Modifié par …", the text, and only
    // then the action buttons. This block used to sit inside the
    // action strip under a comment claiming that WAS Légifrance's
    // pattern; the page itself does not bear that out, and squeezing
    // a 191px badge next to the buttons never fit on a phone.
    <div className="mb-4 flex min-w-0 flex-col items-start gap-1">
      {formattedDate && (
        // Status pill — mirrors the VersionsPanel green "Version en
        // vigueur depuis le X" chip so the in-force date reads as a
        // status, not a footnote.
        <span className="inline-flex items-center rounded-md bg-lavender px-2.5 py-0.5 text-[0.75rem] font-bold uppercase tracking-wider text-lavender-foreground border border-primary/30">
          {isFr
            ? `En vigueur depuis le ${formattedDate}`
            : `An vigè depi ${formattedDate}`}
        </span>
      )}
      {/* 12px and no truncation. This is a sentence, and the thing it
          names — the law that amended this article — is the single most
          useful fact on the row for anyone checking which version applies.
          At 11px with `truncate` it was set smaller than any other prose on
          the page AND cut off mid-title. */}
      <p className="text-[0.75rem] leading-5 text-muted-foreground max-w-full">
        {isFr ? 'Modifié par' : 'Modifye pa'}{' '}
        {href ? (
          <a
            href={href}
            className="text-primary hover:underline font-medium"
          >
            {title}
            {sourceAmendmentArticleNumber
              ? isFr
                ? ` — art. ${sourceAmendmentArticleNumber}`
                : ` — atik ${sourceAmendmentArticleNumber}`
              : ''}
          </a>
        ) : (
          <span className="font-medium text-foreground-secondary">{title}</span>
        )}
      </p>
    </div>
  )
}
