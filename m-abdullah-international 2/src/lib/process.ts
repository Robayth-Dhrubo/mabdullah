/**
 * Recruitment steps, FAQs and the pre-departure checklist.
 *
 * The steps are the proposed sequence from the requirements; the company
 * confirms the official wording, and any fee figures, before launch. Nothing
 * here states a fee amount.
 */

export type Step = {
  title: string;
  body: string;
};

export const steps: Step[] = [
  {
    title: "Browse current job circulars",
    body: "Every live vacancy we are recruiting for is published on the job circulars page, with its destination, trade and closing date. If a job is not listed there, we are not recruiting for it.",
  },
  {
    title: "Read the requirements and terms",
    body: "Each circular states the qualifications, experience, contract length, working hours and what the employer provides. Read these before applying — they decide whether you are eligible.",
  },
  {
    title: "Contact the recruitment office",
    body: "Use the numbers and addresses on our contact page. These are the only verified channels. Anyone asking you for money on our behalf outside the office is not acting for us.",
  },
  {
    title: "Submit your CV and documents",
    body: "Apply through the website or at the office with your CV, passport details and any trade certificates. You will get a reference number for your submission.",
  },
  {
    title: "Attend the interview or trade test",
    body: "Where the employer requires it, you will be called for an interview or a practical trade test. Some trades are tested at our own training centre.",
  },
  {
    title: "Complete selection and documentation",
    body: "If the employer selects you, we guide you through the medical, the employment contract, BMET clearance and the other documents the destination requires.",
  },
  {
    title: "Follow the authorised visa and travel procedure",
    body: "Visa stamping, ticketing and departure follow the official process for your destination. You travel only once every document is in order.",
  },
];

export type Faq = {
  q: string;
  a: string;
};

export const faqs: Faq[] = [
  {
    q: "How do I apply for an overseas job?",
    a: "Find the circular on our job circulars page, check that you meet the requirements, then apply through the Submit your CV page or at either office. You can also call the recruitment office and ask which circulars suit your trade.",
  },
  {
    q: "What documents do I need?",
    a: "At minimum a valid passport, your CV, and any trade or training certificates you hold. Each circular lists what that employer additionally requires. Medical reports and BMET clearance come later in the process, once an employer has selected you.",
  },
  {
    q: "Can I submit my CV online?",
    a: "Yes. The Submit your CV page takes your details and your CV file, and gives you a reference number. Your CV is visible only to our recruitment staff — it is never published.",
  },
  {
    q: "How do I know a job circular is genuine?",
    a: "Check it against this website. A genuine circular from us appears on our job circulars page under our licence, RL No. 2205. If you have been shown a circular in our name that is not listed here, call the office before you pay anyone anything.",
  },
  {
    q: "What qualifications or experience do I need?",
    a: "It depends on the trade. Some roles need a certificate and years of experience; others take general workers with none. The circular states the requirement for that job.",
  },
  {
    q: "How will I hear about interviews?",
    a: "We call the number on your application, and interview announcements are also published on our notices page. Keep the number you applied with active.",
  },
  {
    q: "What fees apply?",
    a: "Costs differ by destination and employer, and are set within the limits the Government of Bangladesh allows. The office states the applicable costs for your circular in writing before you commit. Never pay anyone who will not give you a receipt.",
  },
  {
    q: "How do I contact the recruitment office?",
    a: "Our offices, telephone numbers and email addresses are on the contact page. Those are the verified channels.",
  },
  {
    q: "How can I check whether a vacancy is still open?",
    a: "Each circular carries its status — open, closing soon, or closed — and the closing date. Closed circulars are removed from the active list.",
  },
];

export type ChecklistGroup = {
  name: string;
  items: string[];
};

/**
 * Pre-departure checklist. General guidance only: the destination's own
 * requirements, and the employer's, always take precedence.
 */
export const checklist: ChecklistGroup[] = [
  {
    name: "Documents to carry",
    items: [
      "Passport with your work visa",
      "Signed contract, in a language you can read",
      "BMET clearance card",
      "Medical fitness certificate",
      "Trade certificates and Smart Card",
      "Air ticket and employer's joining letter",
      "Photocopies, kept separately",
    ],
  },
  {
    name: "Before you travel",
    items: [
      "Name and birth date match on every document",
      "Employer's name, address and phone number",
      "Bangladesh embassy number saved",
      "Family knows your flight and who meets you",
      "A bank or licensed way to send money home",
      "Receipts for every payment",
    ],
  },
  {
    name: "On arrival",
    items: [
      "Keep your passport with you. It is yours.",
      "Job, salary and hours match your contract",
      "Register with the Bangladesh mission if required",
      "Call us if anything differs from the promise",
    ],
  },
];

/** The process page in brief: three phases, with one short line per step. */
export const phases = [
  { name: "Find and check", steps: [0, 1, 2] },
  { name: "Apply and assess", steps: [3, 4] },
  { name: "Prepare and travel", steps: [5, 6] },
];

export const stepNotes = [
  "Every real vacancy is on this website.",
  "Check the trade, pay, hours and contract.",
  "Call or visit. Only the numbers on this site are ours.",
  "Online or at the office. You get a reference number.",
  "Some trades are tested at our own centre.",
  "Medical, contract and BMET clearance.",
  "You fly only when every document is in order.",
];
