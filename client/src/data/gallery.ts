import gallery1 from "@assets/gallery/gallery1.jpg";
import gallery2 from "@assets/gallery/gallery2.jpg";
import gallery3 from "@assets/gallery/gallery3.jpg";
import gallery4 from "@assets/gallery/gallery4.jpg";
import gallery5 from "@assets/gallery/gallery5.jpg";
import gallery6 from "@assets/gallery/gallery6.jpg";
import gallery7 from "@assets/gallery/gallery7.jpg";
import gallery8 from "@assets/gallery/gallery8.jpg";

export type GalleryItem = {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  longDescription: string[];
  highlights: string[];
  date?: string;
  location?: string;
};

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Rencontre littéraire",
    category: "Événement",
    image: gallery1,
    description: "Un moment de partage autour de la poésie et de la littérature.",
    date: "2022",
    location: "Maroc",
    longDescription: [
      "Cette rencontre littéraire a réuni auteurs, lecteurs et passionnés de mots dans une atmosphère chaleureuse et intimiste.",
      "Amale Haddazi y a partagé des lectures, des réflexions sur l'écriture et des échanges sincères avec le public présent.",
      "Ces instants de proximité illustrent la vocation de Starlume : créer des ponts entre l'œuvre et ceux qui la reçoivent.",
    ],
    highlights: [
      "Lecture en public",
      "Échange avec les lecteurs",
      "Ambiance intimiste",
      "Moments de signature",
    ],
  },
  {
    id: 2,
    title: "Lecture au pupitre",
    category: "Poésie",
    image: gallery2,
    description: "La voix poétique d'Amale Haddazi en scène, face au public.",
    date: "2020",
    location: "Scène culturelle",
    longDescription: [
      "Au pupitre, Amale Haddazi donne corps aux vers par la voix, le rythme et la présence scénique.",
      "Cette lecture capture l'instant où le poème quitte la page pour devenir souffle, vibration et rencontre avec l'auditoire.",
      "La scène poétique est un espace de transmission où chaque mot trouve sa résonance dans le silence attentif du public.",
    ],
    highlights: [
      "Performance en direct",
      "Textes choisis",
      "Présence scénique",
      "Interaction avec le public",
    ],
  },
  {
    id: 3,
    title: "Performance poétique",
    category: "Festival",
    image: gallery3,
    description: "Une performance poétique lors d'un festival culturel.",
    date: "2019",
    location: "Festival international",
    longDescription: [
      "Lors de ce festival, Amale Haddazi a présenté une performance poétique mêlant lecture, gestuelle et intensité vocale.",
      "L'événement s'inscrivait dans une programmation riche, ouverte aux voix poétiques contemporaines du Maroc et du monde.",
      "Ces festivals sont des vitrines essentielles pour faire circuler la poésie au-delà des cercles habituels de lecteurs.",
    ],
    highlights: [
      "Festival culturel",
      "Performance scénique",
      "Programmation internationale",
      "Visibilité médiatique",
    ],
  },
  {
    id: 4,
    title: "Rencontre culturelle",
    category: "Rencontre",
    image: gallery4,
    description: "Échange culturel et partage autour de l'art et de la création.",
    date: "2018",
    location: "Espace culturel",
    longDescription: [
      "Cette rencontre culturelle a été l'occasion d'un dialogue entre créateurs, artistes et public autour des enjeux de l'écriture contemporaine.",
      "Amale Haddazi y a partagé son parcours, ses influences et sa vision de la poésie comme acte de résistance et de beauté.",
      "Les rencontres culturelles nourrissent l'écosystème littéraire et créent des liens durables entre les acteurs de la scène artistique.",
    ],
    highlights: [
      "Dialogue interculturel",
      "Partage d'expérience",
      "Rencontres artistiques",
      "Découverte de l'univers Starlume",
    ],
  },
  {
    id: 5,
    title: "Publications d'Amale Haddazi",
    category: "Publications",
    image: gallery5,
    description: "Portrait de la poétesse et aperçu de ses principales publications.",
    date: "2020",
    location: "Starlume",
    longDescription: [
      "Cette composition présente Amale Haddazi aux côtés de plusieurs de ses recueils publiés, témoignant de la richesse et de la diversité de son parcours éditorial.",
      "Des recueils aux couvertures iconiques — pont et visage, coquelicot, main et plume — chaque ouvrage porte une esthétique propre et une voix poétique singulière.",
      "Cette image synthétise l'univers Starlume : la rencontre entre l'auteure, ses livres et son public.",
    ],
    highlights: [
      "Portrait de l'auteure",
      "Recueils publiés",
      "Parcours éditorial",
      "Univers Starlume",
    ],
  },
  {
    id: 6,
    title: "Al-Ittihad — Le chuchotement du péché",
    category: "Presse",
    image: gallery6,
    description: "Article de presse sur le recueil « Le chuchotement du péché » dans Al-Ittihad.",
    date: "2018",
    location: "Émirats arabes unis",
    longDescription: [
      "Rubrique Culture du journal Al-Ittihad, avec l'article « Écrit-on pour se cacher ou pour se révéler ? » consacré au recueil « Le chuchotement du péché » d'Amale Haddazi.",
      "L'article de Abdelhakim El Zaoui explore la poétique d'Amale Haddazi, mêlant portrait de l'auteure, couverture du livre et analyse littéraire approfondie.",
      "Cette parution illustre la reconnaissance médiatique de l'œuvre poétique d'Amale Haddazi dans le monde culturel.",
    ],
    highlights: [
      "Journal Al-Ittihad",
      "Rubrique Culture",
      "Critique littéraire",
      "Recueil Le chuchotement du péché",
    ],
  },
  {
    id: 7,
    title: "Manifestations de la mémoire et du rêve",
    category: "Presse",
    image: gallery7,
    description: "Article sur « Malgré l'obscurité » par Saïd Bouaïta.",
    date: "2017",
    location: "Presse culturelle",
    longDescription: [
      "Article « Manifestations de la mémoire et du rêve » consacré au recueil « Malgré l'obscurité » d'Amale Haddazi, par Saïd Bouaïta.",
      "L'analyse explore la dialectique présence/absence, la mémoire et le rêve dans l'écriture poétique d'Amale Haddazi, avec portraits et couverture du livre.",
      "Cette critique confirme la profondeur thématique du recueil et son accueil favorable dans la presse culturelle.",
    ],
    highlights: [
      "Critique de Saïd Bouaïta",
      "Recueil Malgré l'obscurité",
      "Mémoire et rêve",
      "Analyse littéraire",
    ],
  },
  {
    id: 8,
    title: "Al-Seyassah — Entretien",
    category: "Presse",
    image: gallery8,
    description: "Grand entretien avec Amale Haddazi dans Al-Seyassah (Koweït).",
    date: "2019",
    location: "Koweït",
    longDescription: [
      "Rubrique culturelle du journal koweïtien Al-Seyassah, page 31, avec un grand entretien consacré à Amale Haddazi.",
      "« Le poète est comme une éponge, absorbant tout… et le créateur ne peut commencer qu'à partir de lui-même » — l'article présente portrait, couvertures de livres et réflexions sur l'écriture poétique.",
      "Cette parution internationale témoigne de la portée de la voix d'Amale Haddazi au-delà des frontières du Maghreb.",
    ],
    highlights: [
      "Journal Al-Seyassah",
      "Entretien portrait",
      "Rubrique culturelle",
      "Reconnaissance internationale",
    ],
  },
];

export function getGalleryById(id: number) {
  return galleryItems.find((g) => g.id === id);
}

export function getOtherGalleryItems(currentId: number) {
  return galleryItems.filter((g) => g.id !== currentId);
}
