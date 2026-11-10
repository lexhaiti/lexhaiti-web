import type { Explainer } from './types'

/**
 * NOTE FOR THE EDITOR — this is the one explainer that states our own
 * commitments rather than the law, so it is written only from what the
 * platform demonstrably does: the review gate before publication, the
 * facsimile check, the per-article version history, the error reports.
 *
 * It deliberately promises no figure for the delay between a Moniteur
 * issue appearing and our publishing it, because no such figure is
 * enforced anywhere in the code and a promise we cannot keep is worse
 * than no promise. If you want to commit to one, add it to the
 * "Nos délais" section below and it becomes a public undertaking.
 */
export const pratiqueEditoriale: Explainer = {
  slug: 'pratique-editoriale',
  updated: '2026-11-10',
  htReviewed: false,
  related: ['ce-que-publie-le-moniteur', 'textes-abroges-versions'],
  title: {
    fr: 'Notre pratique éditoriale et nos délais de mise à jour',
    ht: 'Pratik editoryal nou an ak delè mizajou nou yo',
  },
  summary: {
    fr: 'Comment un texte entre dans le corpus, ce que nous vérifions avant de le publier, et ce que nous ne faisons pas.',
    ht: 'Kijan yon tèks antre nan korpis la, sa nou verifye anvan nou pibliye l, ak sa nou pa fè.',
  },
  body: [
    {
      kind: 'p',
      fr: "Une base de droit ne vaut que par la confiance qu'on peut lui accorder. Cette page décrit comment nous travaillons, pour que vous puissiez juger de ce que vaut ce que vous lisez ici.",
      ht: 'Yon baz dwa gen valè sèlman dapre konfyans ou ka mete nan li. Paj sa a dekri kijan nou travay, pou w ka jije valè sa w ap li isit la.',
    },
    {
      kind: 'h2',
      fr: 'La source',
      ht: 'Sous la',
    },
    {
      kind: 'p',
      fr: "Nous partons du Journal officiel. Un texte entre dans le corpus parce qu'il a paru au Moniteur, et il y est rattaché au numéro qui l'a publié. Quand nous disposons du fac-similé, il est consultable depuis la fiche du numéro : vous n'avez pas à nous croire sur parole.",
      ht: 'Nou pati nan Jounal ofisyèl la. Yon tèks antre nan korpis la paske li parèt nan Moniteur la, e li atache ak nimewo ki pibliye l la. Lè nou gen faksimile a, ou ka konsilte l depi nan fich nimewo a : ou pa oblije kwè nou sou pawòl.',
    },
    {
      kind: 'h2',
      fr: 'De la numérisation au texte',
      ht: 'Soti nan nimerizasyon rive nan tèks',
    },
    {
      kind: 'p',
      fr: 'Les numéros anciens sont des images. Les transformer en texte cherchable passe par une reconnaissance de caractères, qui se trompe — surtout sur des impressions du XIXᵉ siècle. Les passages douteux sont signalés plutôt que lissés : un numéro peut être marqué comme comportant des zones incertaines, et ces zones sont relues avant publication.',
      ht: 'Ansyen nimewo yo se imaj. Pou transfòme yo an tèks ou ka chèche, fòk gen yon rekonesans karaktè, ki konn twonpe — sitou sou enpresyon 19yèm syèk la. Pasaj ki dwòl yo siyale olye yo plani yo : yon nimewo ka make kòm li gen zòn ki pa sèten, epi zòn sa yo relu anvan piblikasyon.',
    },
    {
      kind: 'note',
      fr: "Les dates portées sur les scans d'archives ne sont pas toujours fiables : le nom du fichier ou l'année du dossier peuvent être décalés d'une année. Nous retenons la date imprimée sur le numéro lui-même, pas celle de son classement.",
      ht: 'Dat ki make sou eskan achiv yo pa toujou serye : non fichye a oswa ane dosye a ka gen yon ane diferans. Nou kenbe dat ki enprime sou nimewo a menm, pa dat klasman l.',
    },
    {
      kind: 'h2',
      fr: 'La relecture avant publication',
      ht: 'Relekti anvan piblikasyon',
    },
    {
      kind: 'p',
      fr: "Rien ne devient public sans avoir été relu. Un numéro en cours de traitement est visible de l'équipe éditoriale seulement ; il n'apparaît ni dans la recherche, ni dans les listes, ni par son adresse directe. La relecture porte sur le sommaire, la transcription et le rattachement des textes au numéro.",
      ht: 'Anyen pa vin piblik san yo pa relu li. Yon nimewo k ap trete vizib sèlman pou ekip editoryal la ; li pa parèt ni nan rechèch la, ni nan lis yo, ni pa adrès dirèk li. Relekti a konsène somè a, transkripsyon an ak rattachman tèks yo ak nimewo a.',
    },
    {
      kind: 'p',
      fr: "Une entrée de sommaire et un texte intégral sont deux niveaux distincts. Nous publions d'abord ce que nous pouvons établir — qu'un texte a paru, où, et sous quel intitulé — avant de disposer de son texte article par article. Mieux vaut une référence vérifiée qu'un texte complet approximatif.",
      ht: 'Yon antre somè ak yon tèks entegral se de nivo diferan. Nou pibliye anvan tou sa nou ka etabli — ke yon tèks parèt, ki kote, anba ki tit — anvan nou gen tèks li atik pa atik. Li pi bon pou gen yon referans ki verifye pase yon tèks konplè ki apwoksimatif.',
    },
    {
      kind: 'h2',
      fr: 'Nos délais',
      ht: 'Delè nou yo',
    },
    {
      kind: 'p',
      fr: "Notre délai dépend d'abord d'une chose que nous ne maîtrisons pas : le moment où un numéro nous parvient. Nous ne publions pas un texte avant d'avoir pu le rattacher à son numéro de parution, et nous préférons un retard à une publication non vérifiée. Quand un texte important n'est pas encore disponible chez nous, le sommaire du numéro vous en donne la référence exacte, ce qui vous permet de le demander à la source.",
      ht: 'Delè nou depann anvan tou de yon bagay nou pa kontwole : moman yon nimewo rive jwenn nou. Nou pa pibliye yon tèks anvan nou ka rattache l ak nimewo parisyon l, e nou prefere yon reta pase yon piblikasyon ki pa verifye. Lè yon tèks enpòtan poko disponib lakay nou, somè nimewo a ba w referans egzak li, sa ki pèmèt ou mande l nan sous la.',
    },
    {
      kind: 'h2',
      fr: 'Ce que nous ne faisons pas',
      ht: 'Sa nou pa fè',
    },
    {
      kind: 'list',
      fr: [
        'Nous ne commentons pas le droit et ne donnons pas de conseil juridique.',
        "Nous ne corrigeons pas les textes. Une coquille présente au Journal officiel est reproduite telle quelle ; c'est le texte publié qui fait foi, pas celui que nous trouverions plus correct.",
        "Nous ne décidons pas qu'un texte est abrogé. Nous enregistrons les abrogations que les textes eux-mêmes prononcent.",
      ],
      ht: [
        'Nou pa komante dwa a e nou pa bay konsèy jiridik.',
        'Nou pa korije tèks yo. Yon fot ki nan Jounal ofisyèl la repwodui jan li ye ; se tèks ki pibliye a ki fè fwa, se pa sa nou ta jwenn ki pi kòrèk la.',
        'Nou pa deside ke yon tèks abwoje. Nou anrejistre abwogasyon tèks yo menm pwononse.',
      ],
    },
    {
      kind: 'h2',
      fr: 'Les erreurs, et comment les signaler',
      ht: 'Erè yo, ak kijan pou siyale yo',
    },
    {
      kind: 'p',
      fr: "Nous en faisons. Un bouton de signalement est attaché à chaque texte : il nous transmet la page exacte d'où vient le signalement, ce qui nous évite de chercher. Les signalements sont traités à la main, et une correction qui touche au texte publié est refaite depuis le fac-similé.",
      ht: 'Nou fè erè. Gen yon bouton siyalman ki atache ak chak tèks : li voye ban nou paj egzak kote siyalman an soti a, sa ki evite nou chèche. Siyalman yo trete alamen, epi yon koreksyon ki touche tèks ki pibliye a refèt depi nan faksimile a.',
    },
    {
      kind: 'note',
      fr: "LexHaïti est une initiative associative, sans mandat officiel. En cas de divergence avec Le Moniteur, c'est Le Moniteur qui fait foi.",
      ht: 'LexHaïti se yon inisyativ asosyatif, san manda ofisyèl. Si gen yon diferans ak Le Moniteur, se Le Moniteur ki fè fwa.',
    },
  ],
}
