import type { Explainer } from './types'

export const constitutionLoisDecrets: Explainer = {
  slug: 'constitution-lois-decrets',
  updated: '2026-11-10',
  htReviewed: false,
  related: ['entree-en-vigueur', 'numerotation-et-citation'],
  title: {
    fr: 'Constitution, lois, décrets : quelles différences',
    ht: 'Konstitisyon, lwa, dekrè : ki diferans',
  },
  summary: {
    fr: "Ces mots ne sont pas interchangeables. Ils désignent des actes qui n'ont ni le même auteur, ni la même force.",
    ht: "Mo sa yo pa entèchanjab. Yo deziyen zak ki pa gen ni menm otè a, ni menm fòs la.",
  },
  body: [
    {
      kind: 'p',
      fr: "Dans le langage courant on dit « la loi » pour tout ce qui vient de l'État. Juridiquement, les actes du corpus se distinguent par deux questions : qui les a pris, et devant quoi doivent-ils s'incliner.",
      ht: "Nan langaj kouran an moun di « lwa a » pou tout sa ki soti nan Leta. Jiridikman, zak nan korpis la diferan dapre de kesyon : kiyès ki pran yo, e devan ki sa yo dwe bese tèt yo.",
    },
    {
      kind: 'h2',
      fr: 'La Constitution',
      ht: 'Konstitisyon an',
    },
    {
      kind: 'p',
      fr: "Elle n'est pas une loi parmi d'autres : elle est la norme à laquelle les autres doivent se conformer. C'est elle qui crée les pouvoirs, leur assigne leurs compétences et fixe les limites qu'ils ne peuvent pas franchir. Une disposition législative qui lui est contraire ne peut être ni promulguée ni appliquée.",
      ht: "Li pa yon lwa pami lòt yo : li se nòm lan ke lòt yo dwe konfòme yo avè l. Se li ki kreye pouvwa yo, ba yo konpetans yo epi fikse limit yo pa ka depase. Yon dispozisyon lejislatif ki kontrè avè l pa ka ni pwomilge ni aplike.",
    },
    {
      kind: 'h2',
      fr: 'La loi',
      ht: 'Lwa a',
    },
    {
      kind: 'p',
      fr: "La loi est l'acte du Pouvoir Législatif. Son domaine est très large, et son auteur est le Parlement, pas l'Exécutif.",
      ht: "Lwa a se zak Pouvwa Lejislatif la. Domèn li laj anpil, e otè l se Palman an, se pa Egzekitif la.",
    },
    {
      kind: 'cite',
      ref: 'Constitution de 1987, article 111',
      href: '/loi/constitution-1987?article=111',
      fr: "Le Pouvoir Législatif fait des lois sur tous les objets d'intérêt public.",
      ht: "Pouvwa Lejislatif la fè lwa sou tout bagay ki enterè piblik.",
    },
    {
      kind: 'p',
      fr: "Une conséquence souvent ignorée : interpréter une loi « par voie d'Autorité » n'appartient qu'au législateur, et cette interprétation prend elle-même la forme d'une loi (article 128). Un ministre ne peut pas décider par circulaire ce qu'une loi veut dire.",
      ht: "Yon konsekans moun souvan bliye : entèprete yon lwa « pa vwa Otorite » se sèlman lejislatè a ki ka fè sa, e entèpretasyon sa a pran fòm yon lwa li menm (atik 128). Yon minis pa ka deside pa sirkilè sa yon lwa vle di.",
    },
    {
      kind: 'h2',
      fr: 'Le décret',
      ht: 'Dekrè a',
    },
    {
      kind: 'p',
      fr: "Le décret émane de l'Exécutif. Une partie substantielle du corpus haïtien est faite de décrets pris pendant des périodes où le Parlement n'était pas en fonction — ils y occupent de fait la place de lois, et beaucoup sont toujours en vigueur. C'est un fait historique à connaître pour lire le corpus, pas une équivalence juridique entre les deux catégories.",
      ht: "Dekrè a soti nan Egzekitif la. Yon pati enpòtan nan korpis ayisyen an fèt ak dekrè yo te pran pandan peryòd kote Palman an pa t ap fonksyone — an reyalite yo okipe plas lwa, e anpil ladan yo toujou an vigè. Se yon reyalite istorik pou w konnen pou li korpis la, se pa yon ekivalans jiridik ant de kategori yo.",
    },
    {
      kind: 'h2',
      fr: "L'arrêté, la circulaire",
      ht: 'Arete a, sirkilè a',
    },
    {
      kind: 'p',
      fr: "L'arrêté est un acte réglementaire : il applique, organise, nomme, fixe des modalités. Le Premier Ministre fait exécuter les lois et détient le pouvoir réglementaire, mais la Constitution lui interdit expressément de suspendre ou d'interpréter les lois (article 159). La hiérarchie est sanctionnée devant le juge.",
      ht: "Arete a se yon zak règlemantè : li aplike, li òganize, li nonmen, li fikse modalite. Premye Minis la fè egzekite lwa yo epi li gen pouvwa règlemantè a, men Konstitisyon an entèdi l klèman sispann oswa entèprete lwa yo (atik 159). Yerachi a sanksyone devan jij la.",
    },
    {
      kind: 'cite',
      ref: 'Constitution de 1987, article 183-2',
      href: '/loi/constitution-1987?article=183-2',
      fr: "Les Tribunaux n'appliquent les Arrêtés et règlements d'administration publique que pour autant qu'ils sont conformes aux Lois.",
      ht: "Tribinal yo aplike Arete ak règleman administrasyon piblik yo sèlman nan mezi yo konfòm ak Lwa yo.",
    },
    {
      kind: 'h2',
      fr: 'Le code',
      ht: 'Kòd la',
    },
    {
      kind: 'p',
      fr: "Un code n'est pas une catégorie d'acte supplémentaire : c'est une mise en ordre. Il rassemble dans un seul corps, numéroté en articles, la matière d'un domaine — civil, pénal, du travail. Sa force est celle des textes qui le composent.",
      ht: "Yon kòd se pa yon kategori zak anplis : se yon mete-an-lòd. Li rasanble nan yon sèl kò, ki nimewote an atik, matyè yon domèn — sivil, penal, travay. Fòs li se fòs tèks ki konpoze l yo.",
    },
    {
      kind: 'note',
      fr: "Dans LexHaïti, chaque texte porte sa catégorie en clair. Si vous cherchez à savoir ce qui l'emporte entre deux textes qui se contredisent, la catégorie est le premier élément à regarder — mais elle ne suffit pas : la date et l'éventuelle abrogation comptent aussi.",
      ht: "Nan LexHaïti, chak tèks pote kategori l klèman. Si w ap chèche konnen kiyès ki genyen ant de tèks ki kontredi youn lòt, kategori a se premye eleman pou w gade — men li pa sifi : dat la ak abwogasyon an konte tou.",
    },
  ],
}
