import { studies } from "./studies";

export type Visual = { src: string; alt: string };
const editorial = (name: string, alt: string): Visual => ({ src: "/images/editorial/" + name + ".webp", alt });

export const serviceImages = {
  "Master Planning": editorial("planning", "Site model with building volumes arranged around a shared courtyard"),
  "Architectural Design": editorial("drawing", "Layers of tracing paper and a floor plan under review"),
  "Interior Design": editorial("materials", "Terracotta, stone, timber and fluted glass samples in window light"),
  "Structural Design": editorial("structure", "Timber study model showing a repeated column and beam grid"),
  "Structural Engineering": editorial("connection", "Illustrative steel connection showing the meeting of a beam and column"),
  "Electrical Design": editorial("lighting", "Concealed light tracing the edge of a timber reception counter"),
  "Mechanical Design": editorial("mechanical", "Exposed ventilation duct below a concrete ceiling"),
  "Plumbing Design": editorial("plumbing", "Stone basin and maintenance panel in a courtyard washroom"),
} as const;

export const monsoon = editorial("monsoon", "Rain falling beyond a sheltered brick veranda");
export const studioImages = {
  collaboration: { src: "/images/studio/studio-collaboration.webp", alt: "Illustrative studio team reviewing a courtyard model" },
  sketch: { src: "/images/studio/courtyard-sketch.webp", alt: "Pencil perspective of the courtyard and its shaded veranda" },
  model: { src: "/images/studio/courtyard-model.webp", alt: "Courtyard scale model with screens and miniature trees" },
  visualisation: { src: "/images/studio/courtyard-visualisation.webp", alt: "Terracotta fins above a courtyard veranda" },
  entrance: { src: "/studio.webp", alt: "Chakrabarti Group office entrance at Arrjavv Square in Kolkata" },
};
export const journalImages = {
  "Client guide": serviceImages["Master Planning"],
  Housing: serviceImages["Architectural Design"],
  "Climate and place": monsoon,
  "Building services": serviceImages["Mechanical Design"],
  "Mixed use": { src: "/avenue.webp", alt: "Planted balconies above a glazed commercial frontage" },
  Interiors: serviceImages["Electrical Design"],
} as const;

export function studySketch(study: (typeof studies)[number]): Visual {
  return { src: "/images/studies" + study.image, alt: "Illustrative pencil perspective of " + study.title.toLowerCase() };
}
