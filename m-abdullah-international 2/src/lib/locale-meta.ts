import { localePath } from "./language";
const names: Record<string, string> = {
  "": "Work abroad,",
  jobs: "Job circulars",
  countries: "Countries",
  training: "Training",
  contact: "Contact",
  about: "About us",
  team: "Our team",
  achievements: "Achievements",
  services: "Recruitment services",
  notices: "Notice board",
  "success-stories": "Success stories",
  gallery: "Gallery",
  "related-businesses": "Related businesses",
  apply: "Submit your CV",
  status: "Track your application",
  process: "Recruitment process",
  checklist: "Pre-departure checklist",
  "for-employers": "For employers",
  "request-manpower": "Request manpower",
  "ethical-recruitment": "Ethical recruitment",
  privacy: "Privacy policy",
};
/** What a search engine or a shared link says under the title of every page. */
export const siteDescription =
  "Licensed overseas recruitment agency from Bangladesh, RL No. 2205.";
export function localizedHead(
  locale: string,
  pathname: string,
  copy: Record<string, string> = {},
  unreviewed = false,
) {
  const [, section = "", slug] = localePath(pathname, "en").split("/");
  const label = names[section] ?? "";
  const localized = Object.fromEntries(
    Object.entries(copy).map(([k, v]) => [k.toLowerCase(), v]),
  );
  const title =
    section === "countries" && slug
      ? localized[slug.replace(/-/g, " ")]
      : section
        ? localized[label.toLowerCase()]
        : [label, "the verified way."]
            .map((text) => copy[text] ?? text)
            .join(" ");
  return {
    meta: [
      { httpEquiv: "content-language", content: locale },
      { title: (title || label || "Home") + " | M Abdullah International" },
      ...(copy[siteDescription]
        ? [{ name: "description", content: copy[siteDescription] }]
        : []),
      ...(unreviewed ? [{ name: "robots", content: "noindex, follow" }] : []),
    ],
  };
}
