/**
 * Gallery categories and success stories.
 *
 * Both are consent-gated. The company supplies photographs, videos and
 * candidate stories, and nothing is published without the written permission
 * of the people in it. Until then these pages show what each section will
 * hold rather than placeholder faces.
 */

export type GalleryCategory = {
  name: string;
  body: string;
};

export const galleryCategories: GalleryCategory[] = [
  {
    name: "Office and company",
    body: "Both Dhaka offices and the reception where candidates are received.",
  },
  {
    name: "Management team",
    body: "The proprietor, the GCC representative and department heads.",
  },
  {
    name: "Recruitment activities",
    body: "Interview days, trade tests and employer visits.",
  },
  {
    name: "Training centre",
    body: "Raabed Technical Training Center, its workshops and equipment.",
  },
  {
    name: "Training sessions",
    body: "Trades being taught: welding, electrical, plumbing and the rest.",
  },
  {
    name: "Company events",
    body: "Pre-departure briefings, orientation days and company occasions.",
  },
  {
    name: "Candidate success stories",
    body: "Photographs and video of candidates who agreed to be shown.",
  },
];

/** Media the company has said it will supply. */
export const awaitedMedia = [
  "Original high-resolution company logo",
  "Management photographs",
  "Office photographs, both locations",
  "Training centre photographs",
  "Recruitment activity photographs",
  "Approved videos",
];

export type SuccessStory = {
  name: string;
  country: string;
  occupation: string;
  story: string;
  /** Written consent on file for publication. */
  consented: boolean;
};

/**
 * Empty on purpose. The requirement is explicit: no fictional testimonials,
 * and no photograph of a person without permission. Stories go in here once
 * the company supplies them with consent recorded.
 */
export const successStories: SuccessStory[] = [];

export const storyFields = [
  "The candidate's approved display name",
  "Destination country",
  "Occupation or job category",
  "What they say about their own experience, in their words",
  "Their training or recruitment background, where relevant",
  "A photograph or video, where they have agreed to one",
  "A record of their consent to publication",
];
