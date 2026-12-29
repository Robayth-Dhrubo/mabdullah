/**
 * What the company has really been doing, with dates and photographs.
 *
 * Everything here was published by the company itself: on its previous website
 * (mabdint.com, April 2026), its Facebook page (mabdullahinternationalbd) or
 * its Instagram account (mabdullahinternational2205). Photographs are cropped
 * only, so that no passport or travel paper can be read.
 *
 * Add nothing here that the company has not published or confirmed. Stories
 * the office writes itself belong in the dashboard, under Success stories.
 */

import laosArrival from "@/assets/company/laos-arrival.jpg";
import laosDeparture from "@/assets/company/laos-departure.jpg";
import laosOnTheRoad from "@/assets/company/laos-on-the-road.jpg";
import laosSiteTeam from "@/assets/company/laos-site-team.jpg";
import laosTeam from "@/assets/company/laos-team-october.jpg";
import officeInterviews from "@/assets/company/office-interviews.jpg";
import officeWelcome from "@/assets/company/office-welcome.jpg";
import raihan from "@/assets/company/raihan-shihab.jpg";
import saudiDeparture from "@/assets/company/saudi-departure.jpg";
import tvChannelOne from "@/assets/company/tv-channel-one.jpg";
import twoCandidates from "@/assets/company/two-candidates.jpg";
import vietnamInterview from "@/assets/company/vietnam-online-interview.jpg";

import { trainingPhotos } from "./training-photos";

export type Departure = {
  /** Written like every other date on the site: "24 December 2026". */
  date: string;
  country: string;
  people: number;
  title: string;
  body: string;
  photo?: string;
  alt?: string;
};

/** Newest first. */
export const departures: Departure[] = [
  {
    date: "22 December 2026",
    country: "Saudi Arabia",
    people: 4,
    title: "Four more leave for Saudi Arabia",
    body: "At the airport before the flight, in the company shirt.",
    photo: saudiDeparture,
    alt: "Four workers in yellow company shirts at the airport",
  },
  {
    date: "21 December 2026",
    country: "Laos",
    people: 5,
    title: "Five workers travel to Laos",
    body: "Laos is our newest destination.",
    photo: laosDeparture,
    alt: "Five workers outside the airport before flying to Laos",
  },
  {
    date: "8 December 2026",
    country: "Vietnam",
    people: 10,
    title: "Ten cleared for Vietnam",
    body: "Their government clearance was issued under our own licence, RL No. 2205.",
  },
  {
    date: "22 November 2026",
    country: "Laos",
    people: 4,
    title: "Four workers arrive in Laos",
    body: "The employer met them on arrival and took them to the company camp.",
    photo: laosArrival,
    alt: "Four workers outside the arrivals hall in Laos",
  },
];

/** The first day counted by `peopleTo`. */
export const countedSince = "November 2026";

export const peopleTo = (country: string) =>
  departures
    .filter((departure) => departure.country === country)
    .reduce((sum, departure) => sum + departure.people, 0);

export const siteTeam = {
  country: "Laos",
  title: "On site at Pak Beng, Laos",
  body: "Our workers at the Pak Beng hydropower project, October 2026.",
  photo: laosSiteTeam,
  alt: "Workers in helmets and safety vests at a hydropower project in Laos",
};

export const placedCandidate = {
  name: "Md Raihan Shihab",
  country: "Saudi Arabia",
  visa: "Worker visa",
  body: "Photographed at our Dhaka office with his passport and travel papers in hand.",
  photo: raihan,
};

export type Broadcast = {
  date: string;
  channel: string;
  topic: string;
};

/** Live discussions with the proprietor as guest, newest first. */
export const broadcasts: Broadcast[] = [
  {
    date: "9 December 2026",
    channel: "Channel One",
    topic: "Vietnam is hiring skilled garment workers from Bangladesh",
  },
  {
    date: "7 December 2026",
    channel: "Desh TV",
    topic: "The future of manpower export from South Asia",
  },
  {
    date: "10 September 2026",
    channel: "Channel One",
    topic: "Manpower export and jobs abroad",
  },
];

/** Shown by the company on its Facebook page, December 2026. */
export const facebookFollowers = "36K";

export const baira = {
  record: "https://baira.org.bd/dir/agency-information/2205",
};

export const photoGroups = [
  "On the way",
  "At work",
  "Training",
  "Interviews",
  "At the office",
  "On television",
] as const;

export type CompanyPhoto = {
  group: (typeof photoGroups)[number];
  photo: string;
  width: number;
  height: number;
  caption: string;
  when: string;
  country?: string;
  /** A video published by the company, opened on its own page. */
  video?: string;
};

export const companyPhotos: CompanyPhoto[] = [
  {
    group: "On the way",
    photo: saudiDeparture,
    width: 1116,
    height: 650,
    caption: "Four workers leaving for Saudi Arabia",
    when: "December 2026",
    country: "Saudi Arabia",
  },
  {
    group: "At work",
    photo: laosSiteTeam,
    width: 1124,
    height: 431,
    caption: "Our workers at the Pak Beng hydropower project",
    when: "October 2026",
    country: "Laos",
  },
  {
    group: "On the way",
    photo: laosDeparture,
    width: 1342,
    height: 858,
    caption: "Five workers on the day they left for Laos",
    when: "December 2026",
    country: "Laos",
    video:
      "https://www.instagram.com/mabdullahinternational2205/reel/DhNhhiLHGZJ/",
  },
  {
    group: "Interviews",
    photo: vietnamInterview,
    width: 646,
    height: 645,
    caption: "Online interview with a factory in Vietnam",
    when: "December 2026",
    country: "Vietnam",
  },
  {
    group: "At the office",
    photo: officeWelcome,
    width: 862,
    height: 646,
    caption: "Welcoming a guest at our reception in Dhaka",
    when: "November 2026",
    country: "Bangladesh",
  },
  {
    group: "At work",
    photo: laosOnTheRoad,
    width: 1212,
    height: 854,
    caption: "On the road to the new job",
    when: "September 2026",
    country: "Laos",
  },
  {
    group: "On television",
    photo: tvChannelOne,
    width: 1324,
    height: 494,
    caption: "Our proprietor, live on Channel One",
    when: "December 2026",
    country: "Bangladesh",
  },
  {
    group: "On the way",
    photo: laosArrival,
    width: 1205,
    height: 797,
    caption: "Arrived, and met by the employer",
    when: "November 2026",
    country: "Laos",
  },
  {
    group: "Interviews",
    photo: officeInterviews,
    width: 796,
    height: 399,
    caption: "Candidates at the office",
    when: "November 2026",
    country: "Bangladesh",
  },
  {
    group: "At work",
    photo: laosTeam,
    width: 1150,
    height: 506,
    caption: "A team with their bags",
    when: "October 2026",
    country: "Laos",
  },
  {
    group: "On the way",
    photo: raihan,
    width: 1110,
    height: 712,
    caption: "Md Raihan Shihab, going to Saudi Arabia",
    when: "September 2025",
    country: "Saudi Arabia",
  },
  {
    group: "On the way",
    photo: twoCandidates,
    width: 1320,
    height: 584,
    caption: "Two candidates in the company shirt",
    when: "April 2026",
    country: "Bangladesh",
  },
  ...trainingPhotos.map(({ src, alt, ...rest }) => ({
    group: "Training" as const,
    photo: src,
    caption: alt,
    country: "Bangladesh",
    ...rest,
  })),
];

/** What to bring, as the company answers it on its own website. */
export const bring = [
  "Passport",
  "CV",
  "Recent photographs",
  "Medical report, if you have one",
];
