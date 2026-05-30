import oeuvre1 from "@assets/Oeuvres/oeuvre1.jpg";
import oeuvre2 from "@assets/Oeuvres/oeuvre2.jpg";
import oeuvre3 from "@assets/Oeuvres/oeuvre3.jpg";
import oeuvre4 from "@assets/Oeuvres/oeuvre4.jpg";
import oeuvre5 from "@assets/Oeuvres/oeuvre5.jpg";

export type ProductItem = {
  id: number;
  title: string;
  category: string;
  description: string;
  price: number | null;
  image: string;
  rating: number;
  badge: string;
  longDescription: string[];
  highlights: string[];
  format: string;
  pages?: string;
  publisher?: string;
};

export const products: ProductItem[] = [
  {
    id: 1,
    title: "Chapitres d'amour",
    category: "Recueil de poésie",
    description: "Un recueil où la passion se déploie en vers lumineux et intimes.",
    price: 25,
    image: oeuvre1,
    rating: 5,
    badge: "Poésie",
    format: "Broché",
    publisher: "Dar al-Farabi",
    longDescription: [
      "« Chapitres d'amour » est un recueil poétique où Amale Haddazi explore les intensités du sentiment amoureux, entre tendresse, désir et mémoire.",
      "La couverture, marquée par une peinture abstraite vibrante, annonce une écriture faite de couleurs, de rythmes et de fragments intimes.",
      "Ce recueil s'adresse aux lecteurs sensibles à la poésie contemporaine, portée par une voix singulière et une musicalité du verbe.",
    ],
    highlights: [
      "Recueil de poésie",
      "Éditions Dar al-Farabi",
      "Thème : amour et passion",
      "Couverture artistique originale",
    ],
  },
  {
    id: 2,
    title: "Une lettre et demie signifie",
    category: "Recueil de poésie",
    description: "Un recueil où le mot fragmenté devient pont entre l'âme et le monde.",
    price: 28,
    image: oeuvre2,
    rating: 5,
    badge: "Essentiel",
    format: "Broché",
    publisher: "Fadaat",
    longDescription: [
      "« Une lettre et demie signifie » est l'un des recueils emblématiques d'Amale Haddazi. La couverture, avec son pont et son visage émergeant de l'eau, traduit visuellement la poésie du seuil et du passage.",
      "L'écriture y joue avec l'inachevé, la lettre incomplète, le sens qui se devine plutôt qu'il ne s'énonce — comme une demie signification toujours en mouvement.",
      "Présenté et signé au Salon du livre de Casablanca, ce recueil a marqué la scène poétique marocaine par sa sensibilité et son originalité formelle.",
    ],
    highlights: [
      "Signature au Salon du livre de Casablanca",
      "Éditions Fadaat",
      "Poésie du fragment et du seuil",
      "Couverture iconique",
    ],
  },
  {
    id: 3,
    title: "Malgré l'obscurité",
    category: "Recueil de poésie",
    description: "Poésie de la lumière et de la résistance face aux ténèbres intérieures.",
    price: 30,
    image: oeuvre3,
    rating: 5,
    badge: "Incontournable",
    format: "Broché",
    publisher: "La Croisée des Chemins",
    longDescription: [
      "« Malgré l'obscurité » est un recueil où Amale Haddazi affronte l'obscurité — intérieure, collective, existentielle — sans renoncer à la lumière.",
      "La main qui s'élève vers un faisceau de lumière sur la couverture symbolise cette quête : écrire malgré l'obscurité, aimer malgré l'absence, espérer malgré la blessure.",
      "Présenté lors de rencontres à Beni Mellal, ce recueil est devenu une référence pour les lecteurs de poésie contemporaine.",
    ],
    highlights: [
      "Thème : lumière et obscurité",
      "Présentations et lectures publiques",
      "Poésie de résistance",
      "Écriture intime et universelle",
    ],
  },
  {
    id: 4,
    title: "Le murmure des nuages",
    category: "Recueil de poésie",
    description: "Poésie de la nature, du silence et de la fragilité.",
    price: 25,
    image: oeuvre4,
    rating: 5,
    badge: "Nouveau",
    format: "Broché",
    longDescription: [
      "« Le murmure des nuages » est un recueil d'une grande délicatesse visuelle et poétique. Le coquelicot rouge sur fond de herbes grises incarne la beauté fragile au cœur du silence.",
      "Amale Haddazi y compose une poésie de la nature, du souffle et de l'attente — où chaque vers est comme un murmure porté par le vent.",
      "Ce recueil invite à la lenteur, à l'écoute et à la contemplation, dans la lignée d'une poésie moderne attentive au visible et à l'invisible.",
    ],
    highlights: [
      "Poésie de la nature",
      "Couverture minimaliste",
      "Thème : silence et fragilité",
      "Écriture contemplative",
    ],
  },
  {
    id: 5,
    title: "Le chuchotement du péché",
    category: "Recueil de poésie",
    description: "Une poésie du corps, de l'eau et de la mémoire.",
    price: 28,
    image: oeuvre5,
    rating: 5,
    badge: "Acclamé",
    format: "Broché",
    publisher: "Fadaat — Amman, Jordanie",
    longDescription: [
      "« Le chuchotement du péché » est un recueil où la main qui émerge de l'eau tenant une plume devient emblème d'une écriture née du flux, du mouvement et du secret.",
      "Amale Haddazi y explore les zones sensibles de l'âme : le désir, la culpabilité, la rédemption, la mémoire corporelle — dans une langue poétique dense et musicale.",
      "Largement commenté dans la presse culturelle internationale, ce recueil confirme la place d'Amale Haddazi parmi les voix poétiques marocaines les plus singulières.",
    ],
    highlights: [
      "Éditions Fadaat",
      "Commentaires presse internationale",
      "Poésie du corps et de l'eau",
      "ISBN : 9789957306656",
    ],
  },
];

export function getProductById(id: number) {
  return products.find((p) => p.id === id);
}

export function getOtherProducts(currentId: number) {
  return products.filter((p) => p.id !== currentId);
}
