import type { Explainer } from './types'

export const ceQuePublieLeMoniteur: Explainer = {
  slug: 'ce-que-publie-le-moniteur',
  updated: '2026-11-10',
  htReviewed: false,
  related: ['entree-en-vigueur', 'pratique-editoriale'],
  title: {
    fr: 'Ce que publie Le Moniteur',
    ht: 'Sa Le Moniteur pibliye',
  },
  summary: {
    fr: "Le Journal officiel de la République. Ce qui y paraît devient opposable ; ce qui n'y paraît pas ne l'est pas.",
    ht: "Jounal ofisyèl Repiblik la. Sa ki parèt ladan l vin opozab ; sa ki pa parèt ladan l pa opozab.",
  },
  body: [
    {
      kind: 'p',
      fr: "Le Moniteur est le Journal officiel de la République d'Haïti. Son rôle n'est pas documentaire mais juridique : c'est la parution au Journal officiel qui, avec la promulgation, rend un acte exécutoire.",
      ht: "Le Moniteur se Jounal ofisyèl Repiblik Ayiti a. Wòl li se pa dokimantè men jiridik : se parisyon nan Jounal ofisyèl la ki, ansanm ak pwomilgasyon an, rann yon zak egzekitwa.",
    },
    {
      kind: 'cite',
      ref: 'Constitution de 1987, article 125',
      href: '/loi/constitution-1987?article=125',
      fr: "Les Lois et autres Actes du Corps Législatif et de l'Assemblée Nationale seront rendus exécutoires par leur promulgation et leur publication au Journal Officiel de la République.",
      ht: "Lwa yo ak lòt Zak Kò Lejislatif la ak Asanble Nasyonal la ap vin egzekitwa lè yo pwomilge yo epi pibliye yo nan Jounal Ofisyèl Repiblik la.",
    },
    {
      kind: 'h2',
      fr: "Ce qu'on y trouve",
      ht: 'Sa nou jwenn ladan l',
    },
    {
      kind: 'p',
      fr: "Un numéro du Moniteur n'est pas consacré à un seul texte. C'est un recueil : son sommaire peut contenir côte à côte une loi, plusieurs décrets, des arrêtés de nomination, des résolutions, des avis, des errata. Les numéros du corpus LexHaïti affichent ce sommaire tel qu'il est, dans l'ordre de parution.",
      ht: "Yon nimewo Moniteur pa konsakre a yon sèl tèks. Se yon rekèy : somè l ka gen youn akote lòt yon lwa, plizyè dekrè, arete nominasyon, rezolisyon, avi, erata. Nimewo korpis LexHaïti yo afiche somè sa a jan li ye, nan lòd parisyon an.",
    },
    {
      kind: 'p',
      fr: "Les numéros ne se suivent pas non plus de façon uniforme. Outre les numéros ordinaires, Le Moniteur publie des numéros spéciaux et extraordinaires, portant leur propre mention. Un même texte peut ainsi paraître dans un « Spécial n° 57 » sans qu'il y ait d'erreur de numérotation.",
      ht: "Nimewo yo pa swiv youn lòt nan yon fason inifòm nonplis. Anplis nimewo òdinè yo, Le Moniteur pibliye nimewo espesyal ak ekstraòdinè, ki pote pwòp mansyon pa yo. Konsa yon menm tèks ka parèt nan yon « Espesyal nimewo 57 » san pa gen erè nimewotasyon.",
    },
    {
      kind: 'h2',
      fr: 'Du sommaire au texte complet',
      ht: 'Soti nan somè a rive nan tèks konplè a',
    },
    {
      kind: 'p',
      fr: "Figurer au sommaire d'un numéro et être disponible en texte intégral sont deux choses différentes. Dans LexHaïti, une entrée de sommaire peut être « promue » : elle devient alors une fiche de texte à part entière, avec ses articles, son statut et ses versions. Tant qu'elle ne l'est pas, elle reste une entrée de sommaire — une preuve de publication, pas encore un texte consultable article par article.",
      ht: "Parèt nan somè yon nimewo ak disponib an tèks entegral se de bagay diferan. Nan LexHaïti, yon antre somè ka vin « pwomouvwa » : lè sa a li tounen yon fich tèks konplè, ak atik li yo, estati l ak vèsyon l yo. Toutotan li pa sa, li rete yon antre somè — yon prèv piblikasyon, poko yon tèks ou ka konsilte atik pa atik.",
    },
    {
      kind: 'note',
      fr: "C'est une distinction utile quand vous cherchez un texte sans le trouver : il se peut que nous ayons le numéro où il a paru sans avoir encore son texte intégral. Le sommaire vous donne alors la référence exacte à demander.",
      ht: "Se yon distenksyon ki itil lè w ap chèche yon tèks men ou pa jwenn li : li ka rive nou gen nimewo kote li parèt la san nou poko gen tèks entegral li. Somè a ba w lè sa a referans egzak pou w mande a.",
    },
    {
      kind: 'h2',
      fr: 'Ce que Le Moniteur ne fait pas',
      ht: 'Sa Le Moniteur pa fè',
    },
    {
      kind: 'list',
      fr: [
        "Il ne commente pas. Il publie le texte, pas son interprétation.",
        "Il ne consolide pas. Un texte modifié dix fois paraît en dix endroits ; reconstituer la version applicable à une date donnée est un travail d'éditeur, pas de journal officiel.",
        "Il ne signale pas rétroactivement les abrogations. Le numéro qui a publié une loi en 1987 ne dira jamais qu'elle a été abrogée en 2005.",
      ],
      ht: [
        "Li pa komante. Li pibliye tèks la, se pa entèpretasyon l.",
        "Li pa konsolide. Yon tèks ki modifye dis fwa parèt nan dis kote ; rekonstitye vèsyon ki aplikab nan yon dat bay se yon travay editè, se pa travay jounal ofisyèl.",
        "Li pa siyale abwogasyon yo retwoaktivman. Nimewo ki te pibliye yon lwa an 1987 p ap janm di ke yo abwoje l an 2005.",
      ],
    },
    {
      kind: 'p',
      fr: "Ces trois limites expliquent l'essentiel du travail de LexHaïti : relier un texte au numéro qui l'a publié, suivre ce qui l'a modifié, et dire dans quel état il se trouve aujourd'hui.",
      ht: "Twa limit sa yo eksplike pi gwo pati nan travay LexHaïti : konekte yon tèks ak nimewo ki pibliye l la, swiv sa ki modifye l, epi di nan ki eta li ye jodi a.",
    },
    {
      kind: 'note',
      fr: "En cas de divergence entre notre reproduction et le numéro du Moniteur, c'est le Moniteur qui fait foi. Quand nous disposons du fac-similé, un lien vous y mène directement.",
      ht: "Si gen yon diferans ant repwodiksyon nou an ak nimewo Moniteur la, se Moniteur la ki fè fwa. Lè nou gen faksimile a, yon lyen mennen w dirèkteman sou li.",
    },
  ],
}
