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
    body: "Your demand letter stays with the licence holder, RL No. 2205.",
  },
  {
    title: "Candidates tested before you see them",
    body: "Trade-tested at our own centre before they reach your shortlist.",
  },
  {
    title: "Volume across the trades you hire",
    body: "Sourced from our own district network, not bought in.",
  },
  {
    title: "One desk through to departure",
    body: "Sourcing, interviews, paperwork and travel through one team.",
  },
  {
    title: "Presence in the Gulf",
    body: "Our GCC representative works with you and your site team.",
  },
  {
    title: "Documentation that survives an audit",
    body: "Contracts, clearances and candidate records kept in order.",
  },
];

/** From the company profile, page 9: what its employers value. */
export const qualities: Reason[] = [
  {
    title: "Hard work",
    body: "Dedicated, also when the work is physical.",
  },
  {
    title: "Loyalty and discipline",
    body: "Sincere, and careful with the rules of the company.",
  },
  {
    title: "Eager to learn",
    body: "Motivated to improve, and to help the company do well.",
  },
  {
    title: "Harmony at work",
    body: "Focused on the task, and easy to work beside.",
  },
  {
    title: "Quick to adapt",
    body: "At home in new cultures and on new kinds of sites.",
  },
];

export type DemandStep = {
  title: string;
  body: string;
};

export const demandSteps: DemandStep[] = [
  {
    title: "Send your requirement",
    body: "Trades, headcount, terms and dates.",
  },
  {
    title: "We confirm what we can supply",
    body: "A realistic number and date. If we cannot fill it, we say so.",
  },
  {
    title: "Demand letter and attestation",
    body: "Demand letter, power of attorney and contract, attested.",
  },
  {
    title: "Sourcing and screening",
    body: "Shortlisted to your brief, trade-tested where needed.",
  },
  {
    title: "Your selection",
    body: "Interview in person, by video or through your representative.",
  },
  {
    title: "Documentation and clearance",
    body: "Medicals, visa stamping and BMET clearance.",
  },
  {
    title: "Ticketing and arrival",
    body: "We confirm travel and tell you who arrives, and when.",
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
    body: "Everything runs under RL No. 2205. We never lend our licence.",
  },
  {
    title: "Costs stated in writing",
    body: "You know the cost before you commit, and every payment gets a receipt.",
  },
  {
    title: "The contract you sign is the contract you work under",
    body: "If an employer changes the terms, we raise it.",
  },
  {
    title: "Passports belong to the worker",
    body: "It is your property, and you keep it.",
  },
  {
    title: "No fabricated documents, ever",
    body: "Experience, age and qualifications shown as they are.",
  },
  {
    title: "A route back to us",
    body: "If the job abroad differs from the promise, call us.",
  },
];
