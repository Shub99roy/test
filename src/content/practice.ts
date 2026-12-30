export const studio = {
  name: "Chakrabarti Group",
  designation: "Architects & Engineers",
  city: "Kolkata",
  region: "West Bengal",
  postalCode: "700016",
  building: "Arrjavv Square",
  floor: "3rd Floor",
  street: "95A, Elliot Road",
  phone: "+91 33 6831 4311",
  email: "chakrabortygroup@gmail.com",
} as const;

export const fullName = `${studio.name} ${studio.designation}`;
export const dial = studio.phone.replaceAll(" ", "");
export const directions =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(
    [
      studio.building,
      studio.street,
      studio.city,
      studio.postalCode,
      "India",
    ].join(", "),
  );

export const sections = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "expertise", label: "Expertise" },
  { id: "sectors", label: "Sectors" },
  { id: "studio", label: "Studio" },
  { id: "journal", label: "Journal" },
  { id: "contact", label: "Contact" },
] as const;

export const services = [
  {
    title: "Master Planning",
    text: "Before we draw individual buildings, we look at the whole site. We map entrances, pedestrian routes, open spaces and the relationships between buildings.",
  },
  {
    title: "Architectural Design",
    text: "We develop the plan and form of the building around daily use. Room layouts, circulation, shade and natural light shape the design from the first sketch.",
  },
  {
    title: "Interior Design",
    text: "We plan how people move through a room, where furniture fits and how light falls on each surface. These decisions guide the choice of finishes, joinery and fittings.",
  },
  {
    title: "Structural Design",
    text: "We lay out columns, beams, slabs and foundations alongside the floor plan, so spans and supports suit the spaces they serve.",
  },
  {
    title: "Structural Engineering",
    text: "We study how loads travel through the building and how the structure responds. The analysis informs member sizes, connections and construction details.",
  },
  {
    title: "Electrical Design",
    text: "We plan lighting, power distribution and the position of switches and outlets around room layouts, equipment and access for maintenance.",
  },
  {
    title: "Mechanical Design",
    text: "We plan air conditioning and ventilation around occupancy and room use. Equipment locations and duct routes are coordinated with beams, ceilings and service shafts.",
  },
  {
    title: "Plumbing Design",
    text: "We plan water supply, drainage and rainwater routes. We coordinate pipework, shafts and access points with the structure and the layout of wet areas.",
  },
] as const;

export const sectors = [
  [
    "Commercial",
    "How do visitors find their way in while daily operations continue? We consider public entrances, working areas, deliveries and the flexibility to change a floor layout.",
  ],
  [
    "Healthcare",
    "In a clinic, the route from reception to consultation should be easy to follow. Waiting areas, daylight and privacy shape the patient experience.",
  ],
  [
    "Hospitals",
    "Emergency arrivals, visitors, clinical teams and supplies move at different speeds. We plan their routes alongside wards, treatment spaces and building services.",
  ],
  [
    "Mixed Use",
    "Different uses can share a site while keeping separate front doors. Access, noise, service routes and shared spaces are early design decisions.",
  ],
  [
    "Housing",
    "We look at the path from the street to each home, the balance of privacy and shared space, and how light and air reach living areas.",
  ],
  [
    "Temples",
    "The approach to the sanctum, the sequence of thresholds and the space for gatherings shape the plan, from quiet daily visits to festivals.",
  ],
  [
    "Hotels",
    "We map the guest journey from arrival to the room alongside housekeeping, kitchens and service access, so the two can work comfortably together.",
  ],
  [
    "Institutions",
    "We plan shared spaces, rooms for focused work and sheltered connections between buildings around the rhythms of a campus.",
  ],
] as const;
