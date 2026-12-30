import { serviceImages, journalImages, studioImages } from "./assets";
import { services, sectors } from "./practice";
import { studies } from "./studies";
import { articles } from "./journal";
import { projectPath, servicePath, sectorPath, articlePath } from "@/lib/paths";

export const hubs = {
  "/projects": [
    "Project studies",
    "Explore architectural concepts across eight building types. Each study looks closely at one design decision and how it could affect everyday use.",
  ],
  "/expertise": [
    "Our expertise",
    "From the first site plan to the position of a light switch, explore the decisions our architects and engineers can help you make.",
  ],
  "/sectors": [
    "Project sectors",
    "An apartment, a clinic and a temple each have a different rhythm. Explore the questions we ask for each building type.",
  ],
  "/studio": [
    "Inside Our Studio",
    "Meet Chakrabarti Group, a Kolkata-based architecture and engineering practice bringing together master planning, architectural design, interiors and building services.",
  ],
  "/approach": [
    "How we work",
    "A guide to the conversations and drawings that take a project from its first brief to a coordinated design.",
  ],
  "/journal": [
    "Studio journal",
    "Practical notes on reading drawings, planning a site and shaping the spaces people use every day.",
  ],
  "/media": [
    "Films & media",
    "Watch our architectural concept film and explore the design studies behind its four scenes.",
  ],
  "/contact": [
    "Contact the studio",
    "Reach Chakrabarti Group at 95A Elliot Road, Kolkata. Call, email or prepare a project enquiry to discuss your site and design needs.",
  ],
  "/careers": [
    "Careers",
    "How to introduce your work to our Kolkata studio for consideration in architecture, interior design and engineering.",
  ],
  "/questions": [
    "Common questions",
    "What to bring to a first conversation, how to define a scope and how to request a consultation with our Kolkata studio.",
  ],
  "/site-information": [
    "Site information",
    "How this website uses your enquiry details, how to read our concept illustrations and where to direct questions about the site.",
  ],
  "/directory": [
    "Site directory",
    "Find a design study, building type, service or journal article, or go directly to the studio and contact pages.",
  ],
} as const;
export type Study = (typeof studies)[number];
export type Service = (typeof services)[number];
export type Sector = (typeof sectors)[number];
export type Article = (typeof articles)[number];
export function studyNamed(title: Study["title"]) {
  return studies.find((x) => x.title === title)!;
}
export function sectorStudies(name: Sector[0]) {
  return studies.filter((x) => x.sector === name);
}
function hubImage(path: string) {
  switch (path) {
    case "/studio": case "/careers": return studioImages.collaboration.src;
    case "/contact": return studioImages.entrance.src;
    case "/projects": return studies[0].image;
    case "/sectors": return "/office.webp";
    case "/media": return "/opening.webp";
    case "/journal": return journalImages["Client guide"].src;
    case "/expertise": return serviceImages["Structural Design"].src;
    default: return serviceImages["Architectural Design"].src;
  }
}

export const pages = [
  ...Object.entries(hubs).map(([path, [title, description]]) => ({
    path,
    title,
    description,
    image: hubImage(path),
    kind: "hub" as const,
  })),
  ...studies.map((item, index) => ({
    path: projectPath(item.title),
    title: item.title,
    description: item.description,
    image: item.image,
    kind: "project" as const,
    item,
    index,
  })),
  ...services.map((item, index) => ({
    path: servicePath(item.title),
    title: item.title,
    description: item.text,
    image: serviceImages[item.title].src,
    kind: "service" as const,
    item,
    index,
  })),
  ...sectors.map((item, index) => ({
    path: sectorPath(item[0]),
    title: item[0],
    description: item[1],
    image: sectorStudies(item[0])[0].image,
    kind: "sector" as const,
    item,
    index,
  })),
  ...articles.map((item, index) => ({
    path: articlePath(item.title),
    title: item.title,
    description: item.intro,
    image: journalImages[item.topic].src,
    kind: "article" as const,
    item,
    index,
  })),
];
export type Entry = (typeof pages)[number];
export const pageAt = (path: string) => pages.find((p) => p.path === path);
export { routeGroup } from "@/lib/paths";
