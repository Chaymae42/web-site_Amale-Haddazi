import ecrit1 from "@assets/Ecrit/ecrit1.jpg";
import ecrit2 from "@assets/Ecrit/ecrit2.jpg";
import ecrit3 from "@assets/Ecrit/ecrit3.jpg";
import ecrit4 from "@assets/Ecrit/ecrit4.jpg";
import ecrit5 from "@assets/Ecrit/ecrit5.jpg";
import ecrit6 from "@assets/Ecrit/ecrit6.jpg";
import ecrit7 from "@assets/Ecrit/ecrit7.jpg";

export type ArticleItem = {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  fullDate: string;
  readTime: string;
  category: string;
  image: string;
  longDescription: string[];
  highlights: string[];
};

export const articles: ArticleItem[] = [
  {
    id: 1,
    title: "Rêve rêve",
    excerpt: "Un appel à la trêve, à l'amour et à la paix profonde de l'âme.",
    date: "2020",
    fullDate: "2020",
    readTime: "3 min",
    category: "Poésie",
    image: ecrit1,
    longDescription: [
      "« Rêve rêve » est un poème d'Amale Haddazi, accompagné d'une œuvre visuelle d'Adil Haouata (technique mixte sur toile, 50×50, 2018).",
      "Le texte appelle à un moment de trêve dans un monde meurtri, invite à ouvrir les bras, retenir les joies et adresser un signe de paix venu du fond de l'âme.",
      "Cette création mêle poésie et art plastique dans l'esprit de Starlume : les mots et l'image dialoguent pour toucher le lecteur autrement.",
    ],
    highlights: [
      "Poème original",
      "Collaboration avec Adil Haouata",
      "Thème : paix et humanité",
      "Technique mixte sur toile",
    ],
  },
  {
    id: 2,
    title: "Parfum de rêve et de mémoire",
    excerpt: "Poésie autour du souvenir, du rêve et de la mémoire olfactive.",
    date: "2019",
    fullDate: "2019",
    readTime: "4 min",
    category: "Poésie",
    image: ecrit2,
    longDescription: [
      "« Parfum de rêve et de mémoire » est une composition poétique visuelle où Amale Haddazi associe vers et peinture abstraite.",
      "Le poème interroge la mémoire olfactive, le parfum qui persiste dans les flacons du souvenir : as-tu senti mon parfum ? Garde-le bien dans les flacons de la mémoire.",
      "L'œuvre illustre la manière dont Amale Haddazi tisse des liens entre rêve, mémoire et création plastique.",
    ],
    highlights: [
      "Poésie visuelle",
      "Art abstrait",
      "Thème : mémoire et rêve",
      "Création originale",
    ],
  },
  {
    id: 3,
    title: "Musique mortelle",
    excerpt: "Une exploration sombre de la musique intérieure et des zones profondes de l'âme.",
    date: "2021",
    fullDate: "2021",
    readTime: "5 min",
    category: "Poésie",
    image: ecrit3,
    longDescription: [
      "« Musique mortelle » est un poème d'Amale Haddazi, présenté avec une peinture abstraite circulaire aux traits verticaux rouge et noir.",
      "Le texte explore les zones sombres de l'âme, la musique intérieure qui peut à la fois apaiser et déchirer — une écriture intense, viscérale, habitée.",
      "Cette œuvre confirme la sensibilité d'Amale Haddazi, capable d'exprimer avec force les émotions les plus intimes.",
    ],
    highlights: [
      "Poème intense",
      "Peinture abstraite",
      "Émotion viscérale",
      "Création poétique originale",
    ],
  },
  {
    id: 4,
    title: "À la fleur d'amandier",
    excerpt: "Poème dédié à la mémoire, à la patrie et aux voix des grand-mères.",
    date: "2018",
    fullDate: "2018",
    readTime: "3 min",
    category: "Poésie",
    image: ecrit4,
    longDescription: [
      "« À la fleur d'amandier » est un poème d'une grande sensibilité, adressé à la fleur d'amandier — symbole de beauté fragile et de renouveau.",
      "Le texte évoque sept histoires en quête d'un conteur, des doigts pleins d'une pensée fugitive, une patrie qui lèche ses blessures en souriant, et les grand-mères suspendant leurs déceptions au dos d'un nuage creux.",
      "Amale Haddazi y déploie une poétique de la mémoire collective, de la femme, de la terre et de la résilience.",
    ],
    highlights: [
      "Poème lyrique",
      "Thème : mémoire et patrie",
      "Symbolisme de l'amandier",
      "Voix féminine et collective",
    ],
  },
  {
    id: 5,
    title: "Nouvelles visions",
    excerpt: "Poèmes autour du temps, du chaos et de la solitude cosmique.",
    date: "2017",
    fullDate: "2017",
    readTime: "6 min",
    category: "Poésie",
    image: ecrit5,
    longDescription: [
      "« Nouvelles visions » rassemble plusieurs poèmes d'Amale Haddazi, dont « Temps infidèle », « Tu es seul dans l'univers » et « Chaos ».",
      "Accompagnés d'une illustration inspirée de l'univers surréaliste, ces textes explorent le temps, la solitude cosmique et la dérive du sens.",
      "Le poème « L'errance du linceul dans le jardin funéraire » clôt cette série avec une intensité mélancolique et visionnaire.",
    ],
    highlights: [
      "Recueil de poèmes",
      "Temps, chaos, univers",
      "Illustration surréaliste",
      "Écriture visionnaire",
    ],
  },
  {
    id: 6,
    title: "Que puis-je être ?",
    excerpt: "Poème sur l'identité, la colère intérieure et la quête de soi.",
    date: "2019",
    fullDate: "2019",
    readTime: "4 min",
    category: "Poésie",
    image: ecrit6,
    longDescription: [
      "« Que puis-je être ? » est un poème d'Amale Haddazi qui interroge l'identité, la colère et la transformation.",
      "Le texte évoque celui qui a oublié sa cravate pendue dans l'air, la glace fondue dans la poche pour avaler l'horizon, le sifflement des canons et les entrailles d'un enfant éclatées dans la mémoire.",
      "Une poésie politique et existentielle, où la question « que puis-je être ? » devient cri et quête.",
    ],
    highlights: [
      "Question identitaire",
      "Intensité politique",
      "Métaphores corporelles",
      "Poésie existentielle",
    ],
  },
  {
    id: 7,
    title: "Corps de blancheur et L'homme du vent",
    excerpt: "Deux poèmes parus dans la revue culturelle Les Émirats culturels, n° 43.",
    date: "2016",
    fullDate: "2016",
    readTime: "5 min",
    category: "Poésie",
    image: ecrit7,
    longDescription: [
      "« Corps de blancheur » et « L'homme du vent » sont deux poèmes d'Amale Haddazi parus dans le magazine culturel Les Émirats culturels, numéro 43, page 15.",
      "Accompagnés d'une illustration hivernale — enfants dans la neige — ces textes explorent la blancheur, le vent, l'enfance et la fragilité du monde.",
      "Cette parution témoigne de la reconnaissance d'Amale Haddazi dans l'espace culturel international et de la diffusion de sa poésie au-delà du Maghreb.",
    ],
    highlights: [
      "Parution en revue culturelle",
      "Les Émirats culturels n° 43",
      "Thème hivernal",
      "Poésie publiée",
    ],
  },
];

export function getArticleById(id: number) {
  return articles.find((a) => a.id === id);
}

export function getOtherArticles(currentId: number) {
  return articles.filter((a) => a.id !== currentId);
}
