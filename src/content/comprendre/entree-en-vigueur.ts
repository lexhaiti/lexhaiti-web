import type { Explainer } from './types'

/**
 * Every claim below rests on the 1987 Constitution as it sits in the
 * corpus. The quotations are copied from the article text, not
 * paraphrased, and each `href` resolves to a real anchor on
 * /loi/constitution-1987.
 */
export const entreeEnVigueur: Explainer = {
  slug: 'entree-en-vigueur',
  updated: '2026-11-10',
  htReviewed: false,
  related: ['constitution-lois-decrets', 'ce-que-publie-le-moniteur'],
  title: {
    fr: 'Comment une loi entre en vigueur',
    ht: 'Kijan yon lwa antre an vigè',
  },
  summary: {
    fr: "Une loi votée n'oblige encore personne. Il lui manque deux actes distincts : la promulgation et la publication.",
    ht: "Yon lwa ki vote poko oblije pèsonn. Li manke de zak diferan : pwomilgasyon ak piblikasyon.",
  },
  body: [
    {
      kind: 'p',
      fr: "C'est la confusion la plus fréquente, et elle a des conséquences pratiques : le jour où le Parlement vote un texte, ce texte ne s'impose à personne. Il lui manque encore deux actes, et ces deux actes sont distincts l'un de l'autre.",
      ht: "Se konfizyon ki pi frekan an, e li gen konsekans pratik : jou Palman an vote yon tèks, tèks sa a pa enpoze tèt li sou pèsonn. Li poko gen de zak, e de zak sa yo diferan youn ak lòt.",
    },
    {
      kind: 'cite',
      ref: 'Constitution de 1987, article 125',
      href: '/loi/constitution-1987?article=125',
      fr: "Les Lois et autres Actes du Corps Législatif et de l'Assemblée Nationale seront rendus exécutoires par leur promulgation et leur publication au Journal Officiel de la République.",
      ht: "Lwa yo ak lòt Zak Kò Lejislatif la ak Asanble Nasyonal la ap vin egzekitwa lè yo pwomilge yo epi pibliye yo nan Jounal Ofisyèl Repiblik la.",
    },
    {
      kind: 'p',
      fr: "« Promulgation » et « publication » ne sont pas deux mots pour la même chose. La promulgation est l'acte par lequel le Président de la République constate que la loi existe et ordonne qu'elle soit exécutée. La publication est sa parution au Journal officiel — Le Moniteur. Tant que l'une des deux manque, le texte n'est pas exécutoire.",
      ht: "« Pwomilgasyon » ak « piblikasyon » se pa de mo pou menm bagay la. Pwomilgasyon se zak kote Prezidan Repiblik la konstate lwa a egziste epi li bay lòd pou yo egzekite l. Piblikasyon se parisyon li nan Jounal ofisyèl la — Le Moniteur. Toutotan youn nan de yo manke, tèks la pa egzekitwa.",
    },
    {
      kind: 'h2',
      fr: 'Le chemin complet',
      ht: 'Chemen konplè a',
    },
    {
      kind: 'list',
      fr: [
        "L'initiative appartient à chacune des deux Chambres et au Pouvoir Exécutif (article 111-1).",
        "Le projet est voté article par article (article 119), et doit être adopté par les deux Chambres dans la même forme et en des termes identiques (article 120).",
        "Le texte voté est immédiatement adressé au Président de la République, qui peut y faire des objections en tout ou en partie (article 121).",
        "Ce droit d'objection s'exerce dans un délai de huit jours francs à compter de la réception (article 122).",
        "Si le Président ne fait aucune objection dans les délais, la loi doit être promulguée (article 123).",
        "Si les Chambres maintiennent leur vote malgré l'objection, le Président est dans l'obligation de la promulguer (article 121-4).",
        "Le Président fait sceller la loi du Sceau de la République et la promulgue (article 144).",
        "La loi est publiée au Journal officiel, et devient alors exécutoire (article 125).",
      ],
      ht: [
        "Inisyativ la se pou chak nan de Chanm yo ak pou Pouvwa Egzekitif la (atik 111-1).",
        "Pwojè a vote atik pa atik (atik 119), epi fòk de Chanm yo adopte l nan menm fòm lan ak nan menm tèm yo (atik 120).",
        "Tèks ki vote a voye imedyatman bay Prezidan Repiblik la, ki ka fè objeksyon sou li an antye oswa an pati (atik 121).",
        "Dwa objeksyon sa a egzèse nan yon delè uit jou fran apati resepsyon an (atik 122).",
        "Si Prezidan an pa fè okenn objeksyon nan delè yo, fòk yo pwomilge lwa a (atik 123).",
        "Si Chanm yo kenbe vòt yo malgre objeksyon an, Prezidan an gen obligasyon pou l pwomilge l (atik 121-4).",
        "Prezidan an fè sele lwa a ak So Repiblik la epi li pwomilge l (atik 144).",
        "Yo pibliye lwa a nan Jounal ofisyèl la, epi se lè sa a li vin egzekitwa (atik 125).",
      ],
    },
    {
      kind: 'h2',
      fr: "Pourquoi la date du titre n'est pas la date de publication",
      ht: "Poukisa dat tit la pa dat piblikasyon an",
    },
    {
      kind: 'p',
      fr: "Une loi porte la date de son adoption, pas celle de sa parution. C'est écrit dans la Constitution elle-même, et c'est la raison pour laquelle une « loi du 8 août » peut n'apparaître au Moniteur que plusieurs semaines plus tard.",
      ht: "Yon lwa pote dat adopsyon l, se pa dat parisyon l. Sa ekri nan Konstitisyon an menm, e se rezon ki fè yon « lwa 8 out » ka parèt nan Moniteur la plizyè semèn apre.",
    },
    {
      kind: 'cite',
      ref: 'Constitution de 1987, article 126',
      href: '/loi/constitution-1987?article=126',
      fr: "La Loi prend date du Jour de son adoption définitive par les deux (2) Chambres.",
      ht: "Lwa a pran dat Jou adopsyon definitif li pa de (2) Chanm yo.",
    },
    {
      kind: 'note',
      fr: "Conséquence pratique : pour savoir si un texte vous oblige aujourd'hui, la date dans son titre ne suffit pas. Il faut la référence du Moniteur où il a paru. C'est pourquoi chaque texte du corpus affiche le numéro et la date du Moniteur qui l'a publié — et quand nous ne l'avons pas, nous le disons plutôt que de le supposer.",
      ht: "Konsekans pratik : pou w konnen si yon tèks oblije w jodi a, dat ki nan tit li a pa sifi. Ou bezwen referans Moniteur kote li parèt la. Se pou sa chak tèks nan korpis la montre nimewo ak dat Moniteur ki pibliye l la — e lè nou pa genyen l, nou di sa olye nou sipoze l.",
    },
    {
      kind: 'h2',
      fr: 'Le contrôle de constitutionnalité intervient avant',
      ht: 'Kontwòl konstitisyonalite a fèt anvan',
    },
    {
      kind: 'p',
      fr: "La Constitution révisée prévoit qu'une loi puisse être déférée au Conseil Constitutionnel avant sa promulgation. Le Conseil statue dans un mois pour une loi ordinaire, quinze jours pour un texte touchant aux droits fondamentaux et aux libertés publiques, huit jours en cas d'urgence.",
      ht: "Konstitisyon ki revize a prevwa yo ka voye yon lwa devan Konsèy Konstitisyonèl la anvan yo pwomilge l. Konsèy la deside nan yon mwa pou yon lwa òdinè, kenz jou pou yon tèks ki touche dwa fondamantal ak libète piblik, uit jou si gen ijans.",
    },
    {
      kind: 'cite',
      ref: 'Constitution de 1987, article 190ter-9',
      href: '/loi/constitution-1987?article=190ter-9',
      fr: "Une disposition déclarée inconstitutionnelle ne peut être promulguée ni mise en application.",
      ht: "Yon dispozisyon yo deklare ki pa konstitisyonèl pa ka pwomilge ni mete an aplikasyon.",
    },
    {
      kind: 'p',
      fr: "Après la promulgation, le contrôle ne disparaît pas : la Cour de Cassation, saisie à l'occasion d'un litige et statuant en Sections réunies, se prononce sur l'inconstitutionnalité des lois (article 183). Et les tribunaux n'appliquent les arrêtés et règlements d'administration publique que pour autant qu'ils sont conformes aux lois (article 183-2).",
      ht: "Apre pwomilgasyon an, kontwòl la pa disparèt : Kou Kasasyon an, lè yo sezi l nan okazyon yon litij epi l ap deside an Seksyon reyini, pwononse l sou enkonstitisyonalite lwa yo (atik 183). Epi tribinal yo aplike arete ak règleman administrasyon piblik yo sèlman nan mezi yo konfòm ak lwa yo (atik 183-2).",
    },
    {
      kind: 'note',
      fr: "LexHaïti reproduit les textes et indique leur source de publication. Il ne remplace pas le Journal officiel : en cas de divergence entre notre version et Le Moniteur, c'est Le Moniteur qui fait foi.",
      ht: "LexHaïti repwodui tèks yo epi li endike sous piblikasyon yo. Li pa ranplase Jounal ofisyèl la : si gen yon diferans ant vèsyon nou an ak Le Moniteur, se Le Moniteur ki fè fwa.",
    },
  ],
}
