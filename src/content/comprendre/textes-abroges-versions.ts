import type { Explainer } from './types'

export const textesAbrogesVersions: Explainer = {
  slug: 'textes-abroges-versions',
  updated: '2026-11-10',
  htReviewed: false,
  related: ['entree-en-vigueur', 'pratique-editoriale'],
  title: {
    fr: 'Textes abrogés et versions historiques',
    ht: 'Tèks abwoje ak vèsyon istorik',
  },
  summary: {
    fr: 'Un texte abrogé ne disparaît pas : il a gouverné des faits, et ces faits se jugent sous la loi de leur temps.',
    ht: 'Yon tèks ki abwoje pa disparèt : li te gouvène reyalite, e reyalite sa yo jije anba lwa epòk yo.',
  },
  body: [
    {
      kind: 'p',
      fr: "On pourrait croire qu'une base de droit n'a besoin que du droit actuel. C'est faux, et pour une raison simple : un litige né en 1995 se juge sous le droit de 1995. Un contrat signé sous un texte abrogé depuis continue de produire ses effets. Supprimer les textes abrogés reviendrait à rendre une partie du passé illisible.",
      ht: 'Moun ta ka panse yon baz dwa bezwen sèlman dwa aktyèl la. Se pa vre, e pou yon rezon senp : yon litij ki fèt an 1995 jije anba dwa 1995 la. Yon kontra ki siyen anba yon tèks yo abwoje depi lè sa a kontinye bay efè l. Efase tèks abwoje yo ta vle di rann yon pati nan pase a ilizib.',
    },
    {
      kind: 'cite',
      ref: 'Constitution de 1987, article 183-1',
      href: '/loi/constitution-1987?article=183-1',
      fr: "L'interprétation d'une Loi donnée par les Chambres Législatives s'impose pour l'objet de cette Loi, sans qu'elle puisse rétroagir en ravissant des droits acquis.",
      ht: 'Entèpretasyon yon Lwa Chanm Lejislatif yo bay enpoze tèt li pou objè Lwa sa a, san li pa ka retwoaji pou l rache dwa moun deja genyen.',
    },
    {
      kind: 'h2',
      fr: 'Les états possibles',
      ht: 'Eta ki posib yo',
    },
    {
      kind: 'p',
      fr: "Dans le corpus, chaque texte porte un état visible dès l'en-tête de sa fiche :",
      ht: 'Nan korpis la, chak tèks pote yon eta ou wè depi nan tèt fich li :',
    },
    {
      kind: 'list',
      fr: [
        'En vigueur — le texte produit ses effets.',
        "Partiellement abrogé — une partie seulement a été supprimée ; le reste continue de s'appliquer.",
        'Abrogé — le texte a été supprimé par un texte postérieur.',
        'Suspendu — ses effets sont interrompus sans que le texte soit supprimé.',
        "Historique — le texte appartient au fonds documentaire et n'a plus vocation à s'appliquer.",
      ],
      ht: [
        'An vigè — tèks la ap bay efè l.',
        'Pasyèlman abwoje — se yon pati sèlman yo retire ; rès la kontinye aplike.',
        'Abwoje — yon tèks ki vin apre a retire tèks la.',
        'Sispann — efè l yo entèwonpi san yo pa retire tèks la.',
        'Istorik — tèks la fè pati fon dokimantè a epi li pa gen vokasyon pou l aplike ankò.',
      ],
    },
    {
      kind: 'note',
      fr: "Le statut d'un article peut différer de celui de son texte. Un code en vigueur contient souvent des articles abrogés un à un par des réformes successives. C'est pourquoi le statut est affiché au niveau de l'article, et pas seulement en tête de texte.",
      ht: 'Estati yon atik ka diferan de estati tèks li a. Yon kòd ki an vigè souvan gen atik yo abwoje youn pa youn nan refòm ki vin youn apre lòt. Se poutèt sa estati a afiche nan nivo atik la, pa sèlman nan tèt tèks la.',
    },
    {
      kind: 'h2',
      fr: 'Lire un texte à la date qui vous intéresse',
      ht: 'Li yon tèks nan dat ki enterese w la',
    },
    {
      kind: 'p',
      fr: "Quand un article a été modifié, ses rédactions successives sont conservées. Le lecteur vous permet de passer de l'une à l'autre : la version applicable aujourd'hui, la version initiale telle qu'elle a été publiée, et les versions intermédiaires dans le temps. Deux rédactions peuvent être comparées côte à côte.",
      ht: 'Lè yo modifye yon atik, redaksyon youn apre lòt yo konsève. Lektè a pèmèt ou pase soti nan youn ale nan lòt : vèsyon ki aplikab jodi a, vèsyon inisyal la jan yo te pibliye l, ak vèsyon entèmedyè yo nan tan an. Ou ka konpare de redaksyon youn akote lòt.',
    },
    {
      kind: 'p',
      fr: "Les textes qui en ont modifié d'autres sont liés dans les deux sens : depuis la fiche d'un texte, vous voyez ce qui l'a modifié, et depuis un texte modificateur, ce qu'il a touché.",
      ht: 'Tèks ki modifye lòt yo konekte nan de sans : depi nan fich yon tèks, ou wè sa ki modifye l, epi depi nan yon tèks ki modifye, sa li te touche.',
    },
    {
      kind: 'h2',
      fr: 'Ce que cela ne vous dit pas',
      ht: 'Sa sa a pa di w',
    },
    {
      kind: 'p',
      fr: "L'absence de mention d'abrogation n'est pas une garantie qu'un texte est en vigueur. Elle signifie que nous n'avons pas connaissance d'une abrogation — ce qui n'est pas la même chose. Une abrogation peut aussi être implicite, lorsqu'un texte postérieur contredit un texte antérieur sans le dire : cette appréciation relève du juge, pas d'une base de données.",
      ht: 'Lè pa gen mansyon abwogasyon sa pa yon garanti ke yon tèks an vigè. Li vle di nou pa konnen gen yon abwogasyon — sa se pa menm bagay la. Yon abwogasyon ka enplisit tou, lè yon tèks ki vin apre kontredi yon tèks anvan san li pa di sa : apresyasyon sa a se jij la ki fè l, se pa yon baz done.',
    },
    {
      kind: 'note',
      fr: "Si vous repérez une abrogation que nous n'avons pas enregistrée, signalez-la. Le signalement est lié au texte concerné, et c'est la voie la plus rapide pour corriger le corpus.",
      ht: 'Si w wè yon abwogasyon nou pa anrejistre, siyale l. Siyalman an konekte ak tèks konsène a, e se chemen ki pi rapid pou korije korpis la.',
    },
  ],
}
