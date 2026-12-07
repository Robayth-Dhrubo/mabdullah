/**
 * Raabed Technical Training Center.
 *
 * The centre and its trade areas come from page 10 of the company profile.
 * Course durations, fees, schedules and intake dates have not been supplied,
 * so the course entries carry no figures and the page says so.
 */

export const centre = {
  name: "Raabed Technical Training Center",
  owner: "M Abdullah International",
  intro:
    "Raabed Technical Training Center is our own training facility. It prepares candidates for the trades we recruit for, so a worker arrives at a site abroad already able to do the job and already assessed.",
  why: [
    "Candidates are trade-tested here before they are put to an employer, which is why employers accept our shortlists.",
    "Workers who train before departure start on better terms than workers who arrive untrained.",
    "Training is open to candidates we recruit and to anyone preparing for overseas work.",
  ],
};

export type TradeArea = {
  name: string;
  body: string;
};

export const tradeAreas: TradeArea[] = [
  {
    name: "Electrical work",
    body: "Wiring, fittings, fault finding and site electrical safety.",
  },
  {
    name: "Construction",
    body: "General construction work and site practice for building projects.",
  },
  { name: "Carpentry", body: "Shuttering, fitting and finishing carpentry." },
  {
    name: "Welding",
    body: "Arc and gas welding, joint preparation and basic fabrication.",
  },
  {
    name: "Plumbing",
    body: "Pipework, fixtures, pressure testing and repairs.",
  },
  {
    name: "HVAC",
    body: "Air conditioning and refrigeration installation and servicing.",
  },
  { name: "Masonry", body: "Block work, plastering and finishing." },
  {
    name: "Language training",
    body: "Workplace English and Arabic for Gulf destinations.",
  },
  {
    name: "Automotive mechanics",
    body: "Vehicle servicing, engine and systems maintenance.",
  },
  {
    name: "Scaffolding",
    body: "Erecting, inspecting and dismantling scaffolds safely.",
  },
  { name: "Painting", body: "Surface preparation, spraying and finishing." },
];

/** What a published course will carry, once the centre supplies the detail. */
export const coursePromise = [
  "Course title and description",
  "Skills covered",
  "Who can enrol",
  "Duration and class schedule",
  "Next intake",
  "Training location",
  "Fees, where approved for publication",
  "Certificate awarded",
  "How to register",
];
