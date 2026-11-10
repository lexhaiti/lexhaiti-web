import type { Explainer } from './types'

export const numerotationEtCitation: Explainer = {
  slug: 'numerotation-et-citation',
  updated: '2026-11-10',
  htReviewed: false,
  related: ['ce-que-publie-le-moniteur', 'textes-abroges-versions'],
  title: {
    fr: 'Comment les textes sont numérotés et cités',
    ht: 'Kijan yo nimewote epi site tèks yo',
  },
  summary: {
    fr: "Un texte se désigne par sa catégorie, sa date et sa source de publication — et un article par son numéro, qui n'est pas toujours un chiffre simple.",
    ht: 'Yon tèks deziyen pa kategori l, dat li ak sous piblikasyon l — e yon atik pa nimewo l, ki pa toujou yon chif senp.',
  },
  body: [
    {
      kind: 'p',
      fr: "Citer correctement n'est pas une politesse d'universitaire : c'est ce qui permet à votre lecteur de retrouver le texte exact dont vous parlez, et de vérifier que vous le citez bien.",
      ht: 'Site kòrèkteman se pa yon politès inivèsitè : se sa ki pèmèt lektè w la jwenn tèks egzak w ap pale a, epi verifye ou site l byen.',
    },
    {
      kind: 'h2',
      fr: 'Identifier un texte',
      ht: 'Idantifye yon tèks',
    },
    {
      kind: 'p',
      fr: "Un texte haïtien se désigne d'abord par trois éléments : sa catégorie, sa date, son objet. « Décret du 8 août 2025 instaurant l'état d'urgence… ». La catégorie dit qui l'a pris ; la date est celle de l'adoption, pas de la parution.",
      ht: 'Yon tèks ayisyen deziyen anvan tou ak twa eleman : kategori l, dat li, objè l. « Dekrè 8 out 2025 ki enstore eta dijans… ». Kategori a di kiyès ki pran l ; dat la se dat adopsyon an, se pa dat parisyon an.',
    },
    {
      kind: 'p',
      fr: "Certains actes portent en plus un numéro officiel, que LexHaïti affiche tel qu'il figure sur le texte, à côté du titre. Tous n'en ont pas : les constitutions et une partie des conventions n'en portent aucun. Quand le numéro manque, il manque — nous n'en fabriquons pas.",
      ht: 'Gen kèk zak ki pote anplis yon nimewo ofisyèl, ke LexHaïti afiche jan li parèt sou tèks la, akote tit la. Se pa tout ki genyen : konstitisyon yo ak yon pati nan konvansyon yo pa pote okenn. Lè nimewo a manke, li manke — nou pa fabrike youn.',
    },
    {
      kind: 'h2',
      fr: 'La référence qui compte vraiment',
      ht: 'Referans ki konte vre a',
    },
    {
      kind: 'p',
      fr: "Puisqu'un texte n'est exécutoire qu'une fois publié, la référence décisive est celle du Moniteur : son numéro et sa date. C'est elle qui permet de remonter à la source officielle. Chaque fiche de texte dans LexHaïti porte cette référence quand nous la connaissons, avec un lien vers le numéro correspondant.",
      ht: 'Piske yon tèks egzekitwa sèlman lè li pibliye, referans desizif la se sa ki nan Moniteur la : nimewo l ak dat li. Se li ki pèmèt remonte jiska sous ofisyèl la. Chak fich tèks nan LexHaïti pote referans sa a lè nou konnen l, ak yon lyen sou nimewo ki koresponn lan.',
    },
    {
      kind: 'h2',
      fr: 'Citer un article',
      ht: 'Site yon atik',
    },
    {
      kind: 'p',
      fr: "À l'intérieur d'un texte, l'unité de citation est l'article. Deux particularités valent d'être connues pour chercher sans se tromper :",
      ht: 'Anndan yon tèks, inite sitasyon an se atik la. De patikilarite merite konnen pou w chèche san w pa twonpe w :',
    },
    {
      kind: 'list',
      fr: [
        "Le premier article s'écrit « Article premier », jamais « Article 1 ». C'est la forme consacrée, et c'est celle que nous conservons.",
        "La numérotation n'est pas toujours continue. Les révisions ajoutent des articles sans renuméroter le reste : d'où les formes 121-2, 183-1, 190ter-5. Le suffixe n'est pas un alinéa, c'est un article à part entière.",
      ],
      ht: [
        'Premye atik la ekri « Atik premye », pa janm « Atik 1 ». Se fòm ki konsakre a, e se sa nou kenbe.',
        'Nimewotasyon an pa toujou kontinye. Revizyon yo ajoute atik san yo pa renimewote rès la : se poutèt sa nou wè fòm tankou 121-2, 183-1, 190ter-5. Sifiks la se pa yon alineya, se yon atik konplè.',
      ],
    },
    {
      kind: 'note',
      fr: "Dans le lecteur, chaque article a sa propre adresse. Le bouton « Copier le lien » vous donne un lien qui ouvre le texte directement à l'article affiché — c'est la façon la plus sûre de renvoyer quelqu'un à un passage précis.",
      ht: 'Nan lektè a, chak atik gen pwòp adrès pa l. Bouton « Kopye lyen an » ba w yon lyen ki ouvri tèks la dirèkteman sou atik ki afiche a — se fason ki pi sèten pou voye yon moun sou yon pasaj presi.',
    },
    {
      kind: 'h2',
      fr: 'Une forme de citation qui tient',
      ht: 'Yon fòm sitasyon ki kenbe',
    },
    {
      kind: 'p',
      fr: "Une citation complète donne au lecteur de quoi vérifier : la catégorie et la date du texte, l'article visé, et la source de publication. Par exemple : « Constitution de 1987, article 125 ». Ou, pour un texte ordinaire : « Décret du 8 août 2025, article 2, Le Moniteur n° 36 du 28 avril 1987 » — la référence du Moniteur étant celle du texte que vous citez, pas celle de votre lecture.",
      ht: 'Yon sitasyon konplè bay lektè a sa l bezwen pou l verifye : kategori ak dat tèks la, atik ki vize a, ak sous piblikasyon an. Pa egzanp : « Konstitisyon 1987, atik 125 ». Oswa, pou yon tèks òdinè : « Dekrè 8 out 2025, atik 2, Le Moniteur nimewo 36 28 avril 1987 » — referans Moniteur la se sa ki pou tèks w ap site a, se pa sa ki pou lekti w la.',
    },
    {
      kind: 'note',
      fr: 'Citez le texte, pas la plateforme. LexHaïti vous aide à trouver et à vérifier ; la source reste Le Moniteur. Un lien vers notre page est utile à votre lecteur, il ne remplace pas la référence officielle.',
      ht: 'Site tèks la, pa platfòm nan. LexHaïti ede w jwenn epi verifye ; sous la rete Le Moniteur. Yon lyen sou paj nou an itil pou lektè w la, li pa ranplase referans ofisyèl la.',
    },
  ],
}
