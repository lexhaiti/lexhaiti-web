/**
 * The questions a reader arrives with before they trust the corpus.
 *
 * Every answer here is grounded in something the site already states:
 * the editorial explainer at /comprendre/pratique-editoriale, the legal
 * notice at /legal, or behaviour you can observe on the site itself.
 * Nothing on this page is a new promise. If an answer cannot be traced
 * to one of those, it does not belong here — a FAQ that invents policy
 * is worse than no FAQ, because it reads as policy.
 *
 * In git rather than the database, like the explainers: reference
 * prose, changed rarely, reviewable as a diff.
 */

import type { Bilingual } from './comprendre/types'

export type FaqEntry = {
  slug: string
  question: Bilingual
  /** One or more paragraphs. Both languages carry the same count. */
  answer: { fr: string[]; ht: string[] }
  /** Where to read more. Every href must resolve. */
  see?: { href: string; label: Bilingual }[]
}

/**
 * False until a Kreyòl speaker has read the translations. The page says
 * so in Kreyòl rather than passing an unreviewed translation off as
 * settled — the same rule the explainers follow.
 */
export const FAQ_HT_REVIEWED = false

/** ISO date of the last substantive revision. */
export const FAQ_UPDATED = '2026-11-11'

export const FAQ: FaqEntry[] = [
  {
    slug: 'valeur-officielle',
    question: {
      fr: 'Les textes publiés ici ont-ils valeur officielle ?',
      ht: 'Èske tèks ki pibliye isit yo gen valè ofisyèl ?',
    },
    answer: {
      fr: [
        'Non. LexHaïti est une initiative associative, sans mandat officiel. Le texte qui fait foi est celui publié au Moniteur, journal officiel de la République d’Haïti.',
        'Chaque texte du corpus est rattaché au numéro qui l’a publié, et le fac-similé est consultable depuis la fiche du numéro lorsque nous en disposons : vous pouvez vérifier plutôt que nous croire. En cas de divergence entre ce que vous lisez ici et Le Moniteur, c’est Le Moniteur qui fait foi.',
      ],
      ht: [
        'Non. LexHaïti se yon inisyativ asosyatif, san manda ofisyèl. Tèks ki fè fwa a se sa ki pibliye nan Moniteur la, jounal ofisyèl Repiblik d’Ayiti a.',
        'Chak tèks nan kòpis la mare ak nimewo ki te pibliye l la, epi faksimile a disponib depi fich nimewo a lè nou genyen l : ou ka verifye olye pou w kwè nou. Si gen yon diferans ant sa ou li isit la ak Moniteur la, se Moniteur la ki fè fwa.',
      ],
    },
    see: [
      {
        href: '/comprendre/pratique-editoriale',
        label: {
          fr: 'Notre pratique éditoriale',
          ht: 'Pratik editoryal nou an',
        },
      },
    ],
  },
  {
    slug: 'conseil-juridique',
    question: {
      fr: 'Puis-je m’appuyer sur LexHaïti pour une décision juridique ?',
      ht: 'Èske m ka konte sou LexHaïti pou yon desizyon jiridik ?',
    },
    answer: {
      fr: [
        'LexHaïti est un outil de lecture et de recherche. Aucune information publiée ici ne remplace un avis juridique professionnel : pour toute décision engageante, consultez un avocat ou une institution compétente.',
      ],
      ht: [
        'LexHaïti se yon zouti pou li ak pou fè rechèch. Okenn enfòmasyon ki pibliye isit la pa ranplase konsèy yon pwofesyonèl : pou nenpòt desizyon enpòtan, konsilte yon avoka oswa yon enstitisyon konpetan.',
      ],
    },
    see: [
      {
        href: '/legal',
        label: { fr: 'Mentions légales', ht: 'Mansyon legal' },
      },
    ],
  },
  {
    slug: 'corpus-complet',
    question: {
      fr: 'Le corpus est-il complet ?',
      ht: 'Èske kòpis la konplè ?',
    },
    answer: {
      fr: [
        'Non, et il ne prétend pas l’être. Le corpus grandit numéro par numéro : un texte y entre parce qu’il a paru au Moniteur et que nous avons pu le rattacher au numéro qui l’a publié.',
        'Une entrée de sommaire et un texte intégral sont deux niveaux distincts. Nous publions d’abord ce que nous pouvons établir — qu’un texte a paru, où, et sous quel intitulé — avant de disposer de son texte article par article. Une référence vérifiée vaut mieux qu’un texte complet approximatif.',
      ],
      ht: [
        'Non, epi li pa pretann li konsa. Kòpis la ap grandi nimewo pa nimewo : yon tèks antre ladan paske li parèt nan Moniteur la epi nou te kapab mare l ak nimewo ki te pibliye l la.',
        'Yon antre nan somè a ak yon tèks konplè se de nivo diferan. Nou pibliye dabò sa nou ka etabli — ke yon tèks parèt, ki kote, ak ki tit — anvan nou gen tèks la atik pa atik. Yon referans verifye pi bon pase yon tèks konplè ki apeprè.',
      ],
    },
    see: [
      {
        href: '/comprendre/pratique-editoriale',
        label: {
          fr: 'Nos délais de mise à jour',
          ht: 'Delè mizajou nou yo',
        },
      },
    ],
  },
  {
    slug: 'citer',
    question: {
      fr: 'Comment citer un texte trouvé ici ?',
      ht: 'Kijan pou m site yon tèks mwen jwenn isit la ?',
    },
    answer: {
      fr: [
        'Citez le texte et sa référence de publication — son intitulé, sa date et le numéro du Moniteur où il a paru — et non l’adresse de ce site. La référence reste valable quels que soient l’outil et l’année ; une URL, non.',
      ],
      ht: [
        'Site tèks la ak referans piblikasyon l — tit li, dat li ak nimewo Moniteur kote li parèt — pa adrès sit sa a. Referans lan rete valab kèlkeswa zouti a ak ane a ; yon URL, non.',
      ],
    },
    see: [
      {
        href: '/comprendre/numerotation-et-citation',
        label: {
          fr: 'Comment les textes sont numérotés et cités',
          ht: 'Kijan tèks yo nimewote epi site',
        },
      },
    ],
  },
  {
    slug: 'en-vigueur',
    question: {
      fr: 'Comment savoir si un texte est encore en vigueur ?',
      ht: 'Kijan pou m konnen si yon tèks toujou an vigè ?',
    },
    answer: {
      fr: [
        'Un texte abrogé reste consultable : il a produit des effets, et on a besoin de le lire pour comprendre une situation ancienne. Sa fiche indique son état et, lorsque nous la connaissons, la référence du texte qui l’a abrogé ou modifié.',
        'L’absence d’une mention d’abrogation ne prouve pas qu’un texte est en vigueur : elle signifie que nous n’avons pas enregistré d’abrogation. C’est une différence qui compte.',
      ],
      ht: [
        'Yon tèks ki abwoje rete disponib pou li : li te gen efè, epi moun bezwen li l pou konprann yon sitiyasyon ansyen. Fich li a montre eta l epi, lè nou konnen l, referans tèks ki abwoje oswa modifye l la.',
        'Lè pa gen mansyon abwogasyon, sa pa pwouve yon tèks an vigè : sa vle di nou pa anrejistre okenn abwogasyon. Se yon diferans ki konte.',
      ],
    },
    see: [
      {
        href: '/comprendre/textes-abroges-versions',
        label: {
          fr: 'Textes abrogés et versions historiques',
          ht: 'Tèks abwoje ak vèsyon istorik',
        },
      },
    ],
  },
  {
    slug: 'provenance',
    question: {
      fr: 'D’où viennent les textes ?',
      ht: 'Ki kote tèks yo soti ?',
    },
    answer: {
      fr: [
        'Du Journal officiel. Les numéros anciens sont des images : les rendre cherchables passe par une reconnaissance de caractères, qui se trompe, surtout sur des impressions du XIXᵉ siècle. Les passages douteux sont signalés plutôt que lissés, et relus avant publication.',
        'Les dates portées sur les scans d’archives ne sont pas toujours fiables. Nous retenons la date imprimée sur le numéro lui-même, pas celle de son classement.',
      ],
      ht: [
        'Nan Jounal ofisyèl la. Ansyen nimewo yo se imaj : pou fè yo chèchab, fòk gen rekonesans karaktè, ki konn fè erè, sitou sou enprime 19yèm syèk la. Pasaj ki pa klè yo siyale olye yo lis, epi yo reli anvan piblikasyon.',
        'Dat ki sou eskan achiv yo pa toujou fyab. Nou kenbe dat ki enprime sou nimewo a li menm, pa dat klasman l.',
      ],
    },
    see: [
      {
        href: '/comprendre/ce-que-publie-le-moniteur',
        label: {
          fr: 'Ce que publie Le Moniteur',
          ht: 'Sa Moniteur la pibliye',
        },
      },
    ],
  },
  {
    slug: 'kreyol',
    question: {
      fr: 'Pourquoi certaines pages portent-elles un avertissement en kreyòl ?',
      ht: 'Poukisa kèk paj gen yon avètisman an kreyòl ?',
    },
    answer: {
      fr: [
        'Parce que la traduction kreyòl de ces pages est un brouillon qu’aucun locuteur n’a encore relu. Nous le disons en kreyòl, à l’endroit où un lecteur kreyolophone le lira, plutôt que de laisser croire que la version est arrêtée. Tant que la relecture n’a pas eu lieu, la version française fait référence.',
      ],
      ht: [
        'Paske tradiksyon kreyòl paj sa yo se yon bouyon pyès moun ki pale kreyòl poko reli. Nou di l an kreyòl, kote yon lektè kreyolofòn ap li l, olye nou kite moun kwè vèsyon an fini. Toutotan relekti a poko fèt, se vèsyon fransè a ki referans.',
      ],
    },
  },
  {
    slug: 'acces',
    question: {
      fr: 'L’accès est-il gratuit ? Faut-il créer un compte ?',
      ht: 'Èske aksè a gratis ? Èske fòk mwen kreye yon kont ?',
    },
    answer: {
      fr: [
        'L’accès est libre, gratuit et sans inscription. Il n’y a ni abonnement, ni mur payant, ni quota. Les comptes existent uniquement pour l’équipe éditoriale, qui en a besoin pour relire et publier.',
      ],
      ht: [
        'Aksè a lib, gratis epi san enskripsyon. Pa gen abònman, pa gen mi pou peye, pa gen kota. Kont yo egziste sèlman pou ekip editoryal la, ki bezwen yo pou reli epi pibliye.',
      ],
    },
  },
  {
    slug: 'reutilisation',
    question: {
      fr: 'Puis-je réutiliser les textes ?',
      ht: 'Èske m ka reitilize tèks yo ?',
    },
    answer: {
      fr: [
        'Les textes de loi et règlements appartiennent au domaine public. La structure de la base de données, les annotations éditoriales et l’interface sont distribuées sous licence libre, la mention de la source étant requise.',
      ],
      ht: [
        'Tèks lwa ak règleman yo se pou domèn piblik la. Estrikti baz done a, anotasyon editoryal yo ak entèfas la distribiye anba yon lisans lib, epi fòk ou di ki sous la.',
      ],
    },
    see: [
      {
        href: '/legal',
        label: { fr: 'Mentions légales', ht: 'Mansyon legal' },
      },
    ],
  },
  {
    slug: 'erreur',
    question: {
      fr: 'J’ai trouvé une erreur. Que faire ?',
      ht: 'Mwen jwenn yon erè. Kisa pou m fè ?',
    },
    answer: {
      fr: [
        'Signalez-la. Un bouton de signalement est attaché à chaque texte et nous transmet la page exacte d’où vient le signalement. Les signalements sont traités à la main, et une correction qui touche au texte publié est refaite depuis le fac-similé.',
      ],
      ht: [
        'Siyale l. Gen yon bouton siyalman sou chak tèks ki voye ban nou paj egzak kote siyalman an soti. Siyalman yo trete alamen, epi yon koreksyon ki touche tèks ki pibliye a refè depi faksimile a.',
      ],
    },
    see: [
      {
        href: '/contact',
        label: { fr: 'Signaler une erreur', ht: 'Siyale yon erè' },
      },
    ],
  },
  {
    slug: 'qui',
    question: {
      fr: 'Qui édite LexHaïti ?',
      ht: 'Kiyès ki edite LexHaïti ?',
    },
    answer: {
      fr: [
        'Ayiti Dijital e.V., association à but non lucratif de droit allemand. Le portail est publié comme un bien public numérique et son code est ouvert.',
      ],
      ht: [
        'Ayiti Dijital e.V., yon asosyasyon san bi likratif anba lwa alman. Pòtal la pibliye kòm yon byen piblik nimerik epi kòd li ouvè.',
      ],
    },
    see: [
      {
        href: '/a-propos',
        label: { fr: 'Le projet', ht: 'Pwojè a' },
      },
    ],
  },
]
