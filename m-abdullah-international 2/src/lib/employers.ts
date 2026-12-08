/**
 * Content for the employer-facing pages.
 *
 * These pages speak to overseas employers and their HR teams rather than to
 * candidates, which is why they live apart from the candidate pages.
 */

export type Reason = {
  title: string;
  body: string;
};

export const reasons: Reason[] = [
  {
    title: "A licensed counterparty",
    body: "We recruit under Bangladesh recruitment licence RL No. 2205 and are a BAIRA member. Your demand letter is handled by the licence holder, not passed down a chain of sub-agents.",
  },
  {
    title: "Candidates tested before you see them",
    body: "Trade candidates are assessed at our own centre, Raabed Technical Training Center, before they reach your shortlist. You interview people who can already do the work.",
  },
  {
    title: "Volume across the trades you hire",
    body: "Construction, machinery operation, transport, hospitality, healthcare support and manufacturing — sourced from our own district network rather than bought in.",
  },
  {
    title: "One desk through to departure",
    body: "Sourcing, screening, interview coordination, documentation, BMET clearance and travel run through one team, with our travel sister concern handling ticketing.",
  },
  {
    title: "Presence in the Gulf",
    body: "Our GCC representative works directly with employers and their site teams, so questions after arrival reach someone in the region.",
  },
  {
    title: "Documentation that survives an audit",
    body: "Contracts, clearances and candidate records are kept to the standard the destination's labour authority expects.",
  },
];

export type DemandStep = {
  title: string;
  body: string;
};

export const demandSteps: DemandStep[] = [
  {
    title: "Send your requirement",
    body: "Trades, headcount, salary and terms, contract length and when you need people on site.",
  },
  {
    title: "We confirm what we can supply",
    body: "We tell you what is realistic from our pool and our centre, and in what timeframe. If we cannot fill it, we say so.",
  },
  {
    title: "Demand letter and attestation",
    body: "You issue the demand letter, power of attorney and employment contract, attested as your country requires.",
  },
  {
    title: "Sourcing and screening",
    body: "We shortlist against your brief and trade-test where the role needs it.",
  },
  {
    title: "Your selection",
    body: "You interview in person, by video, or through your representative in Dhaka. You choose.",
  },
  {
    title: "Documentation and clearance",
    body: "Medicals, visa stamping, BMET clearance and the destination's own requirements.",
  },
  {
    title: "Ticketing and arrival",
    body: "We confirm travel and tell you who is arriving and when.",
  },
];

export type Commitment = {
  title: string;
  body: string;
};

/**
 * Ethical recruitment. Written as commitments the company can be held to, not
 * as marketing. The company reviews this wording before launch.
 */
export const commitments: Commitment[] = [
  {
    title: "No recruitment outside the licence",
    body: "All recruitment is carried out under RL No. 2205. We do not lend our licence, and we do not recruit through unlicensed intermediaries.",
  },
  {
    title: "Costs stated in writing",
    body: "Candidates are told the applicable costs before they commit, within the limits Bangladesh law allows, and every payment is receipted.",
  },
  {
    title: "The contract a candidate signs is the contract they work under",
    body: "We do not send a worker on terms that differ from the contract they signed. If an employer changes the terms, we raise it.",
  },
  {
    title: "Passports belong to the worker",
    body: "A worker's passport is their property. We tell every candidate so before departure.",
  },
  {
    title: "No fabricated documents, ever",
    body: "Experience, age and qualifications are presented as they are. An employer who receives a worker from us receives the worker described.",
  },
  {
    title: "A route back to us",
    body: "Candidates keep our office contact after they travel. If what they find abroad differs from what they were promised, we want to hear it.",
  },
];
