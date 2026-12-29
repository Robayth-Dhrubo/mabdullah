import interviews from "@/assets/company/office-interviews.jpg";
import laos from "@/assets/company/laos-departure.jpg";
import office from "@/assets/company/office-welcome.jpg";
import vietnam from "@/assets/company/vietnam-online-interview.jpg";
import candidates from "@/assets/company/two-candidates.jpg";

import { countries } from "./countries";
import { mapCountryNames } from "./destination-map";

const byCountry: Record<string, string> = {
  ...Object.fromEntries(countries.map(({ name, img }) => [name, img])),
  Laos: laos,
  Vietnam: vietnam,
};
const byKind: Record<string, string> = {
  Interview: interviews,
  Office: office,
  Training: candidates,
};

/**
 * A photograph that belongs to the notice: its country first, then its kind.
 * Nothing for the rest, because a wrong picture says something untrue.
 */
export const noticePicture = (kind: string, country?: string) =>
  (country && byCountry[country]) || byKind[kind];

/** The country chosen by staff, or the one named in the title. */
export const noticeCountry = (notice: { title: string; country?: string }) =>
  notice.country ??
  ["Bangladesh", ...mapCountryNames].find((name) =>
    new RegExp(`(^|\\W)${name}(\\W|$)`).test(notice.title),
  );
