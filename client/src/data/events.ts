import event1 from "@assets/Events/event1.jpg";
import event2 from "@assets/Events/event2.jpg";
import event3 from "@assets/Events/event3.jpg";
import event4 from "@assets/Events/event4.jpg";
import event5 from "@assets/Events/event5.jpg";

export type EventItem = {
  id: number;
  title: string;
  type: "Lecture" | "Spectacle" | "Salon";
  date: string;
  fullDate: string;
  time?: string;
  location: string;
  venue: string;
  organizer: string;
  format: "Présentiel" | "En ligne" | "Hybride";
  description: string;
  details: string;
  longDescription: string[];
  highlights: string[];
  relatedWork?: string;
  image: string;
  status: "Passé" | "À venir" | "Bientôt" | "Complet";
};

export const events: EventItem[] = [
  {
    id: 1,
    title: "Le pouls de l'alphabet — Soirée poétique",
    type: "Lecture",
    date: "11 FÉV 2022",
    fullDate: "Vendredi 11 février 2022",
    time: "20h00",
    location: "Casablanca, Maroc",
    venue: "Espace culturel — Casablanca",
    organizer: "La Maison de la Poésie (Marrakech)",
    format: "Présentiel",
    description: "Soirée poétique et musicale avec Amale Haddazi.",
    details:
      "Organisée par La Maison de la Poésie à Marrakech, cette rencontre a réuni lecture poétique, musique et partage avec le public.",
    longDescription: [
      "« Le pouls de l'alphabet » est une soirée dédiée à la voix, au rythme et à la présence du poème sur scène. Amale Haddazi y partage des textes choisis pour leur musicalité et leur intensité, dans un dialogue constant avec le public.",
      "Entre lecture, fragments musicaux et échanges, le rendez-vous explore la manière dont les mots prennent corps lorsqu'ils sont prononcés à haute voix — comme un souffle qui traverse la salle et relie l'écriture à l'écoute.",
      "Cette soirée s'inscrit dans la volonté de La Maison de la Poésie de faire circuler les voix contemporaines et de créer des espaces de rencontre autour de la création poétique.",
    ],
    highlights: [
      "Lecture poétique en direct",
      "Accompagnement musical",
      "Échange avec le public",
      "Signature et dédicaces",
    ],
    image: event1,
    status: "Passé",
  },
  {
    id: 2,
    title: "Festival de Poésie de Medellín",
    type: "Spectacle",
    date: "31 AOÛT 2020",
    fullDate: "Lundi 31 août 2020",
    location: "Medellín, Colombie (en ligne)",
    venue: "Plateforme numérique du Festival",
    organizer: "Festival international de poésie de Medellín",
    format: "En ligne",
    description: "Participation au Festival international de poésie de Medellín.",
    details:
      "Lecture poétique dans le cadre du 30e Festival international de poésie de Medellín, une programmation internationale ouverte aux voix poétiques du monde.",
    longDescription: [
      "Le Festival international de poésie de Medellín est l'un des rendez-vous poétiques les plus importants d'Amérique latine. Pour sa 30e édition, Amale Haddazi y a participé par une lecture diffusée en ligne, reliant le Maroc à une scène mondiale.",
      "Sa présence a permis de faire entendre une écriture marquée par la mémoire, la langue et l'expérience du corps, dans un dialogue avec des poètes venus d'horizons divers.",
      "Cette participation confirme l'engagement d'Amale Haddazi dans les réseaux de poésie contemporaine et son ouverture aux scènes internationales, même à distance.",
    ],
    highlights: [
      "30e édition du festival",
      "Lecture poétique en ligne",
      "Programmation internationale",
      "Diffusion mondiale",
    ],
    image: event2,
    status: "Passé",
  },
  {
    id: 3,
    title: "Une soirée artistique — Un défi à l'obscurité",
    type: "Salon",
    date: "22 FÉV 2018",
    fullDate: "Jeudi 22 février 2018",
    time: "19h00",
    location: "Beni Mellal, Maroc",
    venue: "Maison de la culture — Beni Mellal",
    organizer: "Maison de la culture de Beni Mellal",
    format: "Présentiel",
    description: "Soirée artistique autour du recueil « Malgré l'obscurité ».",
    details:
      "Rencontre artistique avec lecture, échange et signature du recueil « Malgré l'obscurité ».",
    longDescription: [
      "Organisée à Beni Mellal, cette soirée artistique s'est construite autour du recueil « Malgré l'obscurité », publié aux éditions La Croisée des Chemins.",
      "Amale Haddazi a lu des extraits du recueil, partagé le parcours de l'écriture et échangé avec un public attentif autour des thèmes de la lumière, de la résistance et de la parole poétique face à l'obscurité intérieure et collective.",
      "La soirée s'est conclue par une session de dédicaces, offrant un moment de proximité entre l'auteure et les lecteurs présents.",
    ],
    highlights: [
      "Présentation du recueil « Malgré l'obscurité »",
      "Lecture d'extraits choisis",
      "Dialogue avec le public",
      "Séance de signature",
    ],
    relatedWork: "Malgré l'obscurité",
    image: event4,
    status: "Passé",
  },
  {
    id: 4,
    title: "Cérémonie de signature — Une lettre et demie",
    type: "Salon",
    date: "13 FÉV 2016",
    fullDate: "Samedi 13 février 2016",
    location: "Salon du livre, Casablanca",
    venue: "Stand Fadaat — Salon du livre",
    organizer: "Éditions Fadaat",
    format: "Présentiel",
    description: "Signature du recueil « Une lettre et demie signifie ».",
    details:
      "Cérémonie de signature au Salon du livre de Casablanca, au stand Fadaat.",
    longDescription: [
      "Au cœur du Salon du livre de Casablanca, Amale Haddazi a présenté et signé son recueil « Une lettre et demie signifie », aux éditions Fadaat.",
      "Cette cérémonie a réuni lecteurs, amis de la poésie et curieux de l'écriture, dans une atmosphère conviviale propre aux grands rendez-vous littéraires.",
      "L'événement a permis de découvrir l'univers poétique de l'auteure — fait de fragments, de lettres inachevées et de vers qui questionnent le sens, l'amour et la mémoire — tout en favorisant un échange direct autour de l'œuvre.",
    ],
    highlights: [
      "Salon du livre de Casablanca",
      "Stand Fadaat",
      "Présentation du recueil",
      "Rencontre et dédicaces",
    ],
    relatedWork: "Une lettre et demie signifie",
    image: event3,
    status: "Passé",
  },
  {
    id: 5,
    title: "Enaya célèbre l'expérience poétique d'Amale Haddazi",
    type: "Lecture",
    date: "15 AVR 2019",
    fullDate: "Lundi 15 avril 2019",
    location: "Marrakech, Maroc",
    venue: "Dar Al-Sharifa — Marrakech",
    organizer: "Centre Enaya",
    format: "Présentiel",
    description: "Rencontre culturelle à Marrakech célébrant le parcours poétique d'Amale Haddazi.",
    details:
      "Organisée par le centre Enaya à Marrakech, cette rencontre a célébré l'expérience poétique d'Amale Haddazi, relayée par le journal Al Ittihad Al Ichtiraki.",
    longDescription: [
      "Le centre Enaya a organisé à Marrakech, à Dar Al-Sharifa, une rencontre dédiée à l'expérience poétique d'Amale Haddazi, réunissant écrivains, critiques et public.",
      "L'événement a donné lieu à des lectures, des échanges et un dialogue autour de l'œuvre de la poétesse, dans une atmosphère conviviale et engagée.",
      "Couvert par le journal Al Ittihad Al Ichtiraki (15 avril 2019), ce rendez-vous illustre la place d'Amale Haddazi dans la scène culturelle marocaine.",
    ],
    highlights: [
      "Centre Enaya — Marrakech",
      "Dar Al-Sharifa",
      "Table ronde et lectures",
      "Couverture presse nationale",
    ],
    image: event5,
    status: "Passé",
  },
];

export function getEventById(id: number): EventItem | undefined {
  return events.find((event) => event.id === id);
}

export function getOtherEvents(currentId: number): EventItem[] {
  return events.filter((event) => event.id !== currentId);
}
