import { Handshake, Landmark, Scale } from 'lucide-react'

import { GavelIcon } from '@/components/icons/GavelIcon'

/**
 * The four named texts behind "Accès rapides".
 *
 * Shared because the same four links render in two places and must not
 * drift apart: inside the hero's search card from md up, and as
 * `AccesRapidesSection` below md. One list, two presentations — the
 * owner's call, after the inline row turned into a centred 1/2/1
 * pyramid on a phone while reading perfectly well on a desk.
 *
 * It lives in its own module rather than inside either component
 * because `HeroSection` is a client component and
 * `AccesRapidesSection` is an async server component; importing the
 * list from the latter would drag a server component into the client
 * bundle.
 *
 * NOT the five header categories. Those are Constitution, Codes, Lois,
 * Moniteur, Jurisprudence, and a shortcut that repeats the navigation
 * is not a shortcut. Only the Constitution is a single document; the
 * three codes are bodies of law, so they resolve to a filtered list.
 */
/**
 * The icons are the phone cards' only decoration, so they carry the
 * subject rather than repeat "this is a law" four times. Chosen by the
 * owner: the hammer for the penal code, the scales for the civil code,
 * the Constitution left as it was.
 *
 * Worth knowing when reading these elsewhere: `Gavel` and `Scale` also
 * carry meanings inside jurisprudence, where `Gavel` counts a
 * decision's moyens and `Scale` marks its outcome. Reusing them here
 * is the owner's decision and the overlap is mild — on a row of four
 * shortcuts a hammer reads "criminal law" and scales read "the
 * balance between parties", which is what the civil code is about.
 * Keep the two readings apart when adding icons elsewhere.
 *
 * `Scroll`, the house icon for a law or decree, would have been right
 * for all three codes at once and told the reader nothing.
 *
 * `Handcuffs` exists and was not used. On a Haitian legal portal whose
 * own artwork carries a broken chain, restraint imagery as decoration
 * would be a poor thing to reach for.
 */
export const ACCES_RAPIDES_ENTRIES = [
  {
    key: 'constitution',
    href: '/loi/constitution-1987',
    fallback: 'Constitution de 1987',
    // The founding text of the state, not one law among others.
    icon: Landmark,
  },
  {
    key: 'civil',
    href: '/lois?category=code&code_subcategory=code_civil',
    fallback: 'Code civil',
    // The scales, from the reference the owner sent. That image is a
    // shield carrying a balance; lucide has no shield-and-scales in
    // one glyph, so this is its dominant element. The reading holds:
    // the civil code is the balance struck between two parties.
    icon: Scale,
  },
  {
    key: 'penal',
    href: '/lois?category=code&code_subcategory=code_penal',
    fallback: 'Code pénal',
    // A judge's gavel, drawn for this (see GavelIcon). The owner
    // asked for the hammer; lucide's own gavel is unreadable at 20px
    // and its Hammer is a workshop tool.
    icon: GavelIcon,
  },
  {
    key: 'travail',
    href: '/lois?category=code&code_subcategory=code_travail',
    fallback: 'Code du travail',
    // The employment relationship itself — an agreement between two
    // parties. A briefcase would have said "office", which is not
    // what most work in Haiti looks like.
    icon: Handshake,
  },
] as const
