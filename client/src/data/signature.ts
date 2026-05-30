import signe1 from "@assets/Signature/signe1.jpg";
import signe6 from "@assets/Signature/signe6.jpg";

export type SignatureItem = {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  longDescription: string[];
  highlights: string[];
  deliverables: string[];
};

export const signatureItems: SignatureItem[] = [
  {
    id: 1,
    title: "Écriture sur mesure",
    subtitle: "Textes personnalisés",
    description: "Textes pour mariages, entreprises, événements privés.",
    image: signe1,
    longDescription: [
      "L'écriture sur mesure est au cœur de la ligne Signature Starlume. Chaque texte est conçu en dialogue avec le client, dans le respect de sa voix et de l'émotion à transmettre.",
      "Mariages, anniversaires, hommages, discours d'entreprise ou lettres privées : chaque projet reçoit une attention artisanale et une recherche esthétique exigeante.",
      "Amale Haddazi met son art du mot au service de vos moments les plus précieux, pour que chaque texte devienne un souvenir indélébile.",
    ],
    highlights: [
      "Poèmes de mariage",
      "Discours et hommages",
      "Lettres personnalisées",
      "Textes d'entreprise",
    ],
    deliverables: [
      "Consultation initiale",
      "Proposition de texte",
      "Révisions incluses",
      "Version finale calligraphiée (option)",
    ],
  },
  {
    id: 2,
    title: "Éditions limitées",
    subtitle: "Objets littéraires",
    description: "Recueils et objets littéraires en petites séries.",
    image: signe6,
    longDescription: [
      "Les éditions limitées Starlume transforment la poésie en objet d'art : recueils reliés à la main, carnets de vers, cartes poétiques et coffrets cadeaux.",
      "Chaque édition est produite en petite série, avec une attention particulière portée à la typographie, au papier et à la finition.",
      "Ces créations s'adressent aux collectionneurs, aux amoureux des beaux livres et à ceux qui cherchent un cadeau unique et significatif.",
    ],
    highlights: [
      "Reliure artisanale",
      "Papier de qualité",
      "Séries numérotées",
      "Coffrets cadeaux",
    ],
    deliverables: [
      "Recueils limités",
      "Carnets poétiques",
      "Cartes et marque-pages",
      "Packaging luxe",
    ],
  },
  {
    id: 3,
    title: "Collaborations",
    subtitle: "Partenariats créatifs",
    description: "Marques, galeries et maisons partenaires.",
    image: signe1,
    longDescription: [
      "Starlume ouvre ses portes aux collaborations avec marques, galeries, maisons d'édition et institutions culturelles.",
      "Que ce soit pour une collection capsule, une exposition, une résidence d'écriture ou un événement corporate, chaque partenariat est pensé sur mesure.",
      "L'objectif : faire dialoguer la poésie avec d'autres univers — mode, art, design, gastronomie — pour créer des expériences singulières.",
    ],
    highlights: [
      "Marques et maisons de luxe",
      "Galeries et expositions",
      "Événements corporate",
      "Résidences d'écriture",
    ],
    deliverables: [
      "Brief créatif",
      "Proposition sur mesure",
      "Production du contenu",
      "Accompagnement événementiel",
    ],
  },
];

export function getSignatureById(id: number) {
  return signatureItems.find((s) => s.id === id);
}

export function getOtherSignatureItems(currentId: number) {
  return signatureItems.filter((s) => s.id !== currentId);
}
