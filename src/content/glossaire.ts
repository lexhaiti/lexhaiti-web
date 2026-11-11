/**
 * A reading aid, not an authority.
 *
 * These definitions exist so that a citizen, a student or a journalist
 * can read a text in the corpus without stopping at every third word.
 * They describe how the terms are used in the Haitian texts this site
 * publishes; they are deliberately short, and they are not a substitute
 * for the texts themselves or for professional advice.
 *
 * Where a term carries more than a sentence of consequence, the entry
 * points at the explainer that develops it rather than trying to be the
 * explainer. `see` holds an explainer slug from src/content/comprendre.
 *
 * In git rather than the database, like the explainers and the FAQ.
 */

import type { Bilingual } from './comprendre/types'

export type GlossaryEntry = {
  slug: string
  term: Bilingual
  definition: Bilingual
  /** Slug of the /comprendre explainer that develops the term. */
  see?: string
}

/**
 * False until a Kreyòl speaker has read the translations — the same
 * rule the explainers and the FAQ follow.
 */
export const GLOSSARY_HT_REVIEWED = false

/** ISO date of the last substantive revision. */
export const GLOSSARY_UPDATED = '2026-11-11'

export const GLOSSARY: GlossaryEntry[] = [
  {
    slug: 'abrogation',
    term: { fr: 'Abrogation', ht: 'Abwogasyon' },
    definition: {
      fr: 'Suppression d’un texte pour l’avenir par un texte postérieur. Le texte abrogé cesse de s’appliquer, mais reste nécessaire pour comprendre les situations nées sous son empire.',
      ht: 'Lè yon tèks pita retire yon tèks pou lavni. Tèks ki abwoje a sispann aplike, men li rete nesesè pou konprann sitiyasyon ki te fèt anba li.',
    },
    see: 'textes-abroges-versions',
  },
  {
    slug: 'alinea',
    term: { fr: 'Alinéa', ht: 'Alineya' },
    definition: {
      fr: 'Subdivision d’un article : un paragraphe, désigné par son rang. On cite « article 12, alinéa 2 » pour viser le deuxième paragraphe de cet article.',
      ht: 'Yon sibdivizyon atik : yon paragraf, ki make pa plas li. Moun site « atik 12, alineya 2 » pou vize dezyèm paragraf atik sa a.',
    },
    see: 'numerotation-et-citation',
  },
  {
    slug: 'amendement',
    term: { fr: 'Amendement', ht: 'Amannman' },
    definition: {
      fr: 'Modification apportée à un texte existant. La Constitution de 1987 a été amendée en 2011 : le texte en vigueur est le texte amendé, et l’historique de chaque article permet de lire l’état antérieur.',
      ht: 'Yon chanjman yo fè nan yon tèks ki deja egziste. Konstitisyon 1987 la te amande an 2011 : tèks ki an vigè a se tèks amande a, epi istorik chak atik pèmèt ou li eta anvan an.',
    },
  },
  {
    slug: 'arrete',
    term: { fr: 'Arrêté', ht: 'Arete' },
    definition: {
      fr: 'Acte de l’exécutif — présidentiel, ministériel ou communal — qui exécute ou applique une norme supérieure. Un arrêté ne peut pas contredire une loi.',
      ht: 'Yon zak egzekitif la — prezidansyèl, ministeryèl oswa kominal — ki egzekite oswa aplike yon nòm ki pi wo. Yon arete pa ka kontredi yon lwa.',
    },
    see: 'constitution-lois-decrets',
  },
  {
    slug: 'article',
    term: { fr: 'Article', ht: 'Atik' },
    definition: {
      fr: 'L’unité de base d’un texte normatif. C’est l’article, et non la page, qui est l’adresse d’une règle : c’est par lui qu’on la cite et qu’on la retrouve.',
      ht: 'Inite debaz yon tèks nòmatif. Se atik la, pa paj la, ki adrès yon règ : se pa li yo site l epi jwenn li.',
    },
    see: 'numerotation-et-citation',
  },
  {
    slug: 'circulaire',
    term: { fr: 'Circulaire', ht: 'Sikilè' },
    definition: {
      fr: 'Instruction adressée par une administration à ses propres services pour dire comment appliquer un texte. Elle n’ajoute rien au droit et ne lie pas les administrés.',
      ht: 'Yon enstriksyon yon administrasyon voye bay pwòp sèvis li yo pou di kijan pou aplike yon tèks. Li pa ajoute anyen nan dwa a epi li pa mare moun ki anba administrasyon an.',
    },
  },
  {
    slug: 'code',
    term: { fr: 'Code', ht: 'Kòd' },
    definition: {
      fr: 'Recueil ordonné des règles d’une matière — civil, pénal, travail, commerce — réunies en un seul texte numéroté en continu.',
      ht: 'Yon rekèy òganize règ yon matyè — sivil, penal, travay, komès — ki reyini nan yon sèl tèks ki nimewote youn dèyè lòt.',
    },
  },
  {
    slug: 'constitution',
    term: { fr: 'Constitution', ht: 'Konstitisyon' },
    definition: {
      fr: 'Le texte supérieur : il organise les pouvoirs publics et énonce les droits fondamentaux. Aucune loi ne peut lui être contraire. Celle en vigueur date de 1987, amendée en 2011.',
      ht: 'Tèks ki pi wo a : li òganize pouvwa piblik yo epi li di ki dwa fondamantal moun genyen. Okenn lwa pa ka kontrè ak li. Sa ki an vigè a soti nan 1987, amande an 2011.',
    },
    see: 'constitution-lois-decrets',
  },
  {
    slug: 'corpus',
    term: { fr: 'Corpus', ht: 'Kòpis' },
    definition: {
      fr: 'L’ensemble des textes réunis et transcrits sur ce site, chacun rattaché au numéro du Moniteur qui l’a publié.',
      ht: 'Tout tèks ki reyini epi transkri sou sit sa a, chak mare ak nimewo Moniteur ki te pibliye l la.',
    },
  },
  {
    slug: 'decret',
    term: { fr: 'Décret', ht: 'Dekrè' },
    definition: {
      fr: 'Acte de l’exécutif. Selon la période et le fondement sur lequel il est pris, un décret peut avoir une portée réglementaire ou produire des effets de nature législative — d’où l’importance de lire le visa qui l’ouvre.',
      ht: 'Yon zak egzekitif la. Selon peryòd la ak baz ki sèvi pou pran l, yon dekrè ka gen yon pòte règlemantè oswa bay efè ki gen nati lejislatif — se poutèt sa li enpòtan pou li viza ki ouvè l la.',
    },
    see: 'constitution-lois-decrets',
  },
  {
    slug: 'decret-loi',
    term: { fr: 'Décret-loi', ht: 'Dekrè-lwa' },
    definition: {
      fr: 'Texte pris par l’exécutif mais portant sur une matière normalement réservée au législateur. L’intitulé lui-même signale cette double nature.',
      ht: 'Yon tèks egzekitif la pran men ki sou yon matyè ki nòmalman rezève pou lejislatè a. Tit la li menm montre doub nati sa a.',
    },
    see: 'constitution-lois-decrets',
  },
  {
    slug: 'disposition-transitoire',
    term: { fr: 'Disposition transitoire', ht: 'Dispozisyon tranzitwa' },
    definition: {
      fr: 'Article qui règle le passage de l’ancien régime au nouveau : ce qui reste soumis au texte abrogé, et à partir de quand le nouveau s’applique.',
      ht: 'Yon atik ki regle pasaj ant ansyen rejim lan ak nouvo a : sa ki rete anba tèks ki abwoje a, epi depi kilè nouvo a aplike.',
    },
    see: 'entree-en-vigueur',
  },
  {
    slug: 'entree-en-vigueur',
    term: { fr: 'Entrée en vigueur', ht: 'Antre an vigè' },
    definition: {
      fr: 'Le moment à partir duquel un texte s’applique. Ce n’est ni la date de signature ni, nécessairement, celle de publication : le texte peut fixer lui-même son point de départ.',
      ht: 'Moman kote yon tèks kòmanse aplike. Se pa dat siyati a ni, nesesèman, dat piblikasyon an : tèks la ka fikse pwòp pwen depa l.',
    },
    see: 'entree-en-vigueur',
  },
  {
    slug: 'erratum',
    term: { fr: 'Erratum', ht: 'Eratòm' },
    definition: {
      fr: 'Rectificatif publié au Moniteur pour corriger une erreur matérielle d’un numéro précédent. Il fait partie du texte qu’il corrige.',
      ht: 'Yon rektifikatif ki pibliye nan Moniteur la pou korije yon erè materyèl nan yon nimewo anvan. Li fè pati tèks l ap korije a.',
    },
  },
  {
    slug: 'fac-simile',
    term: { fr: 'Fac-similé', ht: 'Faksimile' },
    definition: {
      fr: 'La reproduction image du numéro imprimé. C’est la pièce qui permet de vérifier une transcription plutôt que de la croire sur parole.',
      ht: 'Repwodiksyon an imaj nimewo ki enprime a. Se pyès ki pèmèt ou verifye yon transkripsyon olye pou w kwè l sou pawòl.',
    },
    see: 'pratique-editoriale',
  },
  {
    slug: 'jurisprudence',
    term: { fr: 'Jurisprudence', ht: 'Jirispridans' },
    definition: {
      fr: 'L’ensemble des décisions rendues par les tribunaux. Elle ne crée pas la règle, mais elle dit comment les juges la lisent.',
      ht: 'Tout desizyon tribinal yo rann. Li pa kreye règ la, men li di kijan jij yo li l.',
    },
  },
  {
    slug: 'loi',
    term: { fr: 'Loi', ht: 'Lwa' },
    definition: {
      fr: 'Texte voté par le pouvoir législatif. Elle s’impose aux actes de l’exécutif et doit elle-même se conformer à la Constitution.',
      ht: 'Yon tèks pouvwa lejislatif la vote. Li enpoze tèt li sou zak egzekitif yo epi li menm dwe konfòm ak Konstitisyon an.',
    },
    see: 'constitution-lois-decrets',
  },
  {
    slug: 'loi-constitutionnelle',
    term: { fr: 'Loi constitutionnelle', ht: 'Lwa konstitisyonèl' },
    definition: {
      fr: 'Loi qui modifie la Constitution elle-même, suivant la procédure que celle-ci prévoit pour sa propre révision.',
      ht: 'Yon lwa ki modifye Konstitisyon an li menm, selon pwosedi Konstitisyon an prevwa pou pwòp revizyon l.',
    },
  },
  {
    slug: 'moniteur',
    term: { fr: 'Le Moniteur', ht: 'Le Moniteur' },
    definition: {
      fr: 'Le journal officiel de la République d’Haïti. C’est là que paraissent les textes, et c’est le texte qui y paraît qui fait foi.',
      ht: 'Jounal ofisyèl Repiblik d’Ayiti a. Se la tèks yo parèt, epi se tèks ki parèt la ki fè fwa.',
    },
    see: 'ce-que-publie-le-moniteur',
  },
  {
    slug: 'numero-special',
    term: { fr: 'Numéro spécial', ht: 'Nimewo espesyal' },
    definition: {
      fr: 'Livraison du Moniteur consacrée à un ou quelques textes, publiée hors de la série ordinaire et numérotée séparément.',
      ht: 'Yon livrezon Moniteur ki konsakre a youn oswa kèk tèks, pibliye andeyò seri òdinè a epi nimewote apa.',
    },
    see: 'ce-que-publie-le-moniteur',
  },
  {
    slug: 'preambule',
    term: { fr: 'Préambule', ht: 'Preyanbil' },
    definition: {
      fr: 'Texte d’ouverture qui énonce les intentions et les principes dont le texte procède. Il éclaire la lecture des articles qui suivent.',
      ht: 'Tèks ouvèti ki di entansyon ak prensip tèks la soti ladan. Li klere lekti atik ki vini apre yo.',
    },
  },
  {
    slug: 'promulgation',
    term: { fr: 'Promulgation', ht: 'Pwomilgasyon' },
    definition: {
      fr: 'L’acte par lequel le chef de l’État constate qu’une loi est adoptée et ordonne son exécution. Elle précède la publication et ne se confond pas avec elle.',
      ht: 'Zak kote chèf Leta a konstate yon lwa vote epi li bay lòd pou egzekite l. Li vini anvan piblikasyon epi li pa menm bagay ak li.',
    },
    see: 'entree-en-vigueur',
  },
  {
    slug: 'publication',
    term: { fr: 'Publication', ht: 'Piblikasyon' },
    definition: {
      fr: 'La parution du texte au Moniteur. C’est elle qui rend le texte opposable : on ne peut pas se voir appliquer une règle qui n’a pas été publiée.',
      ht: 'Lè tèks la parèt nan Moniteur la. Se li ki fè tèks la opozab : yo pa ka aplike sou ou yon règ ki pa t pibliye.',
    },
    see: 'entree-en-vigueur',
  },
  {
    slug: 'ratification',
    term: { fr: 'Ratification', ht: 'Ratifikasyon' },
    definition: {
      fr: 'Approbation formelle, par l’autorité compétente, d’un engagement déjà signé — le plus souvent un traité — qui lui donne effet en droit interne.',
      ht: 'Apwobasyon fòmèl, pa otorite konpetan an, yon angajman ki deja siyen — pi souvan yon trete — ki ba li efè nan dwa entèn lan.',
    },
  },
  {
    slug: 'reglement',
    term: { fr: 'Règlement', ht: 'Règleman' },
    definition: {
      fr: 'Norme générale prise par l’exécutif pour l’application d’une loi. Elle précise, elle ne supplée pas.',
      ht: 'Yon nòm jeneral egzekitif la pran pou aplike yon lwa. Li presize, li pa ranplase.',
    },
  },
  {
    slug: 'resolution',
    term: { fr: 'Résolution', ht: 'Rezolisyon' },
    definition: {
      fr: 'Décision prise par un organe collégial — conseil des ministres, assemblée — et publiée comme telle au Moniteur.',
      ht: 'Yon desizyon yon ògàn kolejyal pran — konsèy minis, asanble — epi ki pibliye konsa nan Moniteur la.',
    },
  },
  {
    slug: 'sommaire',
    term: { fr: 'Sommaire', ht: 'Somè' },
    definition: {
      fr: 'La liste des textes contenus dans un numéro du Moniteur. Il donne la référence exacte d’un texte même lorsque nous n’en publions pas encore le contenu intégral.',
      ht: 'Lis tèks ki nan yon nimewo Moniteur. Li bay referans egzak yon tèks menm lè nou poko pibliye tout kontni l.',
    },
    see: 'ce-que-publie-le-moniteur',
  },
  {
    slug: 'version-consolidee',
    term: { fr: 'Version consolidée', ht: 'Vèsyon konsolide' },
    definition: {
      fr: 'Le texte tel qu’il se lit à une date donnée, une fois intégrées ses modifications successives. Ce n’est pas un texte officiel nouveau : c’est une lecture datée d’un texte modifié.',
      ht: 'Tèks la jan li li nan yon dat bay, lè tout chanjman youn apre lòt yo entegre. Se pa yon nouvo tèks ofisyèl : se yon lekti ki gen dat sou yon tèks ki modifye.',
    },
    see: 'textes-abroges-versions',
  },
]

/** Strips accents so "Abrogation" and "Élection" group under A and E. */
function initial(term: string): string {
  const first = term.trim().charAt(0).toUpperCase()
  return first.normalize('NFD').replace(/[̀-ͯ]/g, '')
}

/**
 * The glossary grouped by initial letter, sorted in the reader's own
 * language — the Kreyòl term for a term can start with a different
 * letter than the French one ("Abrogation" / "Abwogasyon" agree,
 * "Décret" / "Dekrè" do not always).
 */
export function glossaryByLetter(
  lang: 'fr' | 'ht',
): { letter: string; entries: GlossaryEntry[] }[] {
  const collator = new Intl.Collator('fr', { sensitivity: 'base' })
  const sorted = [...GLOSSARY].sort((a, b) =>
    collator.compare(a.term[lang], b.term[lang]),
  )

  const groups: { letter: string; entries: GlossaryEntry[] }[] = []
  for (const entry of sorted) {
    const letter = initial(entry.term[lang])
    const last = groups[groups.length - 1]
    if (last && last.letter === letter) last.entries.push(entry)
    else groups.push({ letter, entries: [entry] })
  }
  return groups
}
