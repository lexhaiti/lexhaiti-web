/**
 * The five shortcuts on the line the field leaves behind.
 *
 * They are pastilles — rounded, outlined, on one line beside the
 * second door to advanced search. Three shapes were tried first: a
 * row of hairline cells, a running sentence, and the quotation set
 * alone in the serif. The owner turned all three down and showed the
 * shape she wanted instead, which is this one. It is not a new
 * vocabulary either: `/recherche` already offers its examples as
 * exactly these pastilles, so the hero now says what the search page
 * says, in the same words.
 *
 *
 * NOT `home/acces-rapides-entries.ts`, which this one does not import
 * and does not replace. That list offers the Code pénal and the Code
 * du travail; the corpus holds neither. Asked directly —
 * `/legal-texts?category=code&code_subcategory=code_penal` — the API
 * answers `total: 0`, and the same for `code_travail`. Two of those
 * four shortcuts have been leading to an empty list page. Rather than
 * edit a list two other components read, this skin keeps its own and
 * the old one stays untouched until the owner decides its fate.
 *
 * What is here was checked against the running API, text by text:
 * `constitution-1987`, `code-civil` and `acte-de-l-independance-1804`
 * all exist, and `declaration-universelle-des-droits-de-l-homme-1948`
 * holds the article the fourth door quotes, under the number
 * `premier`.
 *
 * FOUR NAMES AND A SENTENCE. The first three and the last name what
 * they are; the fourth is a sentence, and where it comes from is what the reader
 * finds on the other side. It is the only line on the page that asks
 * to be clicked out of curiosity rather than need, and the sentence
 * earns it: article 1 of the Universal Declaration of Human Rights,
 * proclaimed in Paris on 10 December 1948 — « Tous les êtres humains
 * naissent libres et égaux en dignité et en droits ». The drawing above
 * the field carries a broken chain. This is the article that goes
 * under it.
 *
 * It stood on article 3 of the constitution Toussaint Louverture
 * sanctioned on 3 July 1801 — « Tous les hommes y naissent, vivent et
 * meurent libres et Français » — while the Declaration was missing from
 * the corpus. The owner asked for the Declaration from the start; on
 * 17.12.2026 its preamble and all thirty articles were imported in the
 * official French wording of the United Nations, and the category
 * `convention`, which had held nothing, now holds it. This entry moved
 * then, and nothing else did; that is why these lines sit in a list
 * rather than in the component.
 *
 * Article 1 carries the number `premier`, as the 1987 constitution's
 * does in this house, so the link reads `?article=premier`.
 *
 * The fourth label stays French in every catalogue. It is a quotation
 * from a French text, and translating the United Nations' own wording
 * into Creole here would be inventing a source that does not exist.
 */
export const RACCOURCIS = [
  {
    key: 'constitution',
    href: '/loi/constitution-1987',
    fallback: 'Constitution de 1987',
  },
  {
    key: 'civil',
    href: '/loi/code-civil',
    fallback: 'Code civil',
  },
  {
    // The Acte de l'Indépendance stood here until 16.12.2026, when the
    // owner swapped it for the penal code. The act is the country's
    // founding document and almost never the thing a reader arrives
    // looking for; the penal code is, and it belongs beside the civil
    // one. The declaration's own voice is still on this row — it is
    // the line that closes it.
    key: 'penal',
    // Not `/loi/code-penal`: there is no such document. The corpus
    // holds the penal code as a category and not as one text, so this
    // is the filtered list, which is the form the house already uses
    // for it (see `acces-rapides-entries.ts`). The civil code next to
    // it does exist as a single text, which is why that one is a
    // `/loi/` link and this one is not.
    href: '/lois?category=code&code_subcategory=code_penal',
    fallback: 'Code pénal',
  },
  {
    // The fifth door was the gazette, which the owner added to the row
    // herself. On 16.12.2026 she replaced it: "Ich würde Le Moniteur
    // durch Index alphabetique ersetzen."
    //
    // It is not a new name. `menu.codes.indexAZ` already reads "Index
    // Alphabétique" in the header's Codes menu and points at this same
    // route, so the row now says what the navigation says. (The header
    // capitalises the adjective; French does not, and this one is set
    // as French sets it.)
    //
    // AND NOT the Moniteur's own index. `/moniteur/repertoire` calls
    // itself "Index alphabétique et chronologique du journal officiel"
    // and covers 1900–1944 — a historical slice, reachable from the
    // Moniteur page where it belongs. A door in the hero labelled
    // "Index alphabétique" promises the whole corpus, so it opens the
    // whole corpus.
    //
    // Checked against the running API, as the note at the top of this
    // file requires of every entry: `?sort=alphabetical` answers
    // `total: 34`, opening on "Acte de l'Indépendance".
    key: 'index',
    href: '/lois?sort=alphabetical',
    fallback: 'Index alphabétique',
  },
  {
    key: 'libres',
    // Last, and alone on its line: on a phone the four doors above it
    // are a two-column grid and this one spans both columns, which is
    // what the owner asked for on 16.12.2026 — "put the one tous les
    // hommes naissent libres as one button all the width, down".
    //
    // It is also verbatim now. It stood shortened while it shared a
    // line with four others and had 374px it could not have; a row of
    // its own is exactly the room the whole article needs.
    //
    // The one that is not a document's name, and the one that wears
    // the flag's red. variants.css reads this.
    role: 'citation' as const,
    // `?article=premier`, the house's own form for an article inside a
    // text (see `rt-art-ref` in LawDetail), not a `#` fragment. The
    // Declaration's first article is numbered `premier`, not `1`, and
    // `normalizeArticleNumber` does not treat the two as the same, so
    // the word is what belongs here.
    href: '/loi/declaration-universelle-des-droits-de-l-homme-1948?article=premier',
    fallback:
      '« Tous les êtres humains naissent libres et égaux en dignité et en droits »',
    // The same sentence, cut at a word, for a screen too narrow to
    // hold it. Asked for on 17.12.2026: on a phone the line ran out
    // of plate inside « dignité » and broke off there — "égaux en d…"
    // — which reads as a fault rather than as a quotation continuing
    // on the other side. It now stops where the sentence has a joint,
    // after « égaux », and the ellipsis says the rest is one tap away.
    //
    // No new source and no new wording: these are the first eight
    // words of the same article, in the United Nations' own French.
    // The desk still shows the whole sentence; only the narrow screen
    // reads this one, and `variants.css` is what chooses between them.
    fallbackShort: '« Tous les êtres humains naissent libres et égaux… »',
    // And the whole article, for a desk. 18.12.2026: "I want the
    // whole article premier." On that screen the citation leaves the
    // doors' line, takes one of its own and reads over two lines —
    // the only width with the 1124px the sentence pair would want on
    // one. Below it, nothing changes: a tablet keeps the single
    // sentence, a phone the eight words.
    fallbackFull:
      '« Tous les êtres humains naissent libres et égaux en dignité et en '
      + 'droits. Ils sont doués de raison et de conscience et doivent agir '
      + 'les uns envers les autres dans un esprit de fraternité. »',
  },
] as const
