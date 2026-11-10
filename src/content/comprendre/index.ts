import type { Explainer } from './types'
import { ceQuePublieLeMoniteur } from './ce-que-publie-le-moniteur'
import { constitutionLoisDecrets } from './constitution-lois-decrets'
import { entreeEnVigueur } from './entree-en-vigueur'
import { numerotationEtCitation } from './numerotation-et-citation'
import { pratiqueEditoriale } from './pratique-editoriale'
import { textesAbrogesVersions } from './textes-abroges-versions'

/**
 * Reading order, not alphabetical order. A reader who starts at the
 * top and works down meets the ideas in the order they depend on each
 * other: when a text binds you, what the words on it mean, where it
 * was published, how we handle it, and what happens to it afterwards.
 */
export const EXPLAINERS: Explainer[] = [
  entreeEnVigueur,
  constitutionLoisDecrets,
  numerotationEtCitation,
  ceQuePublieLeMoniteur,
  pratiqueEditoriale,
  textesAbrogesVersions,
]

export function getExplainer(slug: string): Explainer | undefined {
  return EXPLAINERS.find((e) => e.slug === slug)
}

export type { Block, Bilingual, Explainer } from './types'
