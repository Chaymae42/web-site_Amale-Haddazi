import lifstyle1 from "@assets/LifeStyle/lifstyle1.jpg";
import lifstyle2 from "@assets/LifeStyle/lifstyle2.jpg";
import lifstyle3 from "@assets/LifeStyle/lifstyle3.jpg";

export type LifestyleItem = {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  longDescription: string[];
  highlights: string[];
  mood: string;
};

export const lifestyleItems: LifestyleItem[] = [
  {
    id: 1,
    title: "Promenade au jardin",
    subtitle: "Instant personnel",
    description: "Un moment calme en plein air, entre nature, lumière et présence simple.",
    image: lifstyle1,
    mood: "Sérénité & nature",
    longDescription: [
      "La promenade au jardin est un rituel de lenteur, un moment où la nature devient source d'inspiration et de recueillement.",
      "Entre les sentiers verdoyants et la lumière filtrée, Amale Haddazi trouve des instants de silence propices à l'écriture et à la méditation.",
      "Ces moments personnels nourrissent l'univers poétique de Starlume, où la beauté du quotidien devient matière à vers.",
    ],
    highlights: [
      "Connexion avec la nature",
      "Inspiration poétique",
      "Moment de recueillement",
      "Lumière et présence",
    ],
  },
  {
    id: 2,
    title: "Moments partagés",
    subtitle: "Rencontre",
    description: "Une photo de groupe qui garde la chaleur des rencontres et des liens humains.",
    image: lifstyle2,
    mood: "Chaleur humaine",
    longDescription: [
      "Les moments partagés sont le cœur battant de l'art de vivre Starlume : des rencontres sincères, des sourires et des échanges authentiques.",
      "Autour de la poésie, de la culture et du voyage, ces instants créent une communauté de lecteurs, d'amis et de passionnés.",
      "Chaque rencontre est une page supplémentaire dans l'histoire de Starlume, tissée de liens humains et de complicités culturelles.",
    ],
    highlights: [
      "Rencontres authentiques",
      "Communauté de lecteurs",
      "Échanges culturels",
      "Souvenirs partagés",
    ],
  },
  {
    id: 3,
    title: "Complicités culturelles",
    subtitle: "Souvenir",
    description: "Un souvenir collectif dans un cadre verdoyant, entre amitié, voyage et échange.",
    image: lifstyle3,
    mood: "Voyage & amitié",
    longDescription: [
      "Les complicités culturelles naissent lors de voyages, de festivals et de rencontres où l'art et l'amitié se mêlent.",
      "Dans un cadre verdoyant, entre rires et conversations, ces souvenirs collectifs incarnent l'esprit Starlume : ouverture, curiosité et partage.",
      "Le voyage — intérieur ou extérieur — est une source constante d'inspiration pour l'écriture et la création poétique.",
    ],
    highlights: [
      "Voyage culturel",
      "Amitié et complicité",
      "Cadre naturel",
      "Inspiration créative",
    ],
  },
];

export function getLifestyleById(id: number) {
  return lifestyleItems.find((l) => l.id === id);
}

export function getOtherLifestyleItems(currentId: number) {
  return lifestyleItems.filter((l) => l.id !== currentId);
}
