import { relatedBusinesses } from "@/lib/businesses";
import { z } from "zod";
import { profile, mission, vision } from "@/lib/company";
import { services } from "@/lib/services";
import { centre, tradeAreas } from "@/lib/training";
import { reasons } from "@/lib/employers";

// Only these public marketing paragraphs are editable. Links, privacy notices,
// form labels, demo warnings and licence numbers are managed separately.
export const pageFields = [
  {
    id: "home.introduction",
    label: "Home · Introduction",
    source:
      "Every job we recruit for is published under our licence. Check it, then apply directly — no brokers in between.",
  },
  {
    id: "home.overview",
    label: "Home · Company overview",
    source:
      "Based in Bangladesh, we connect skilled, semi-skilled and non-skilled workers with overseas employers. We source and screen candidates, arrange interviews and guide applicants through the recruitment process.",
  },
  {
    id: "home.training",
    label: "Home · Training",
    source:
      "Practical trade and language training that prepares candidates for the standards employers expect on day one.",
  },
  {
    id: "home.contact",
    label: "Home · Contact",
    source: "Speak with our Dhaka office. We reply to every genuine enquiry.",
  },
  { id: "about.intro", label: "About · Overview", source: profile.intro },
  { id: "about.vision", label: "About · Vision", source: vision },
  ...mission.map((source, i) => ({
    id: "about.mission." + i,
    label: "About · Mission " + (i + 1),
    source,
  })),
  ...relatedBusinesses.map((item) => ({
    id: "business." + item.name,
    label: "Related businesses · " + item.name,
    source: item.intro,
  })),
  ...services.map((item) => ({
    id: "services." + item.title,
    label: "Services · " + item.title,
    source: item.body,
  })),
  ...reasons.map((item) => ({
    id: "employers." + item.title,
    label: "Employers · " + item.title,
    source: item.body,
  })),
  { id: "training.intro", label: "Training · Overview", source: centre.intro },
  ...tradeAreas.map((item) => ({
    id: "training." + item.name,
    label: "Training · " + item.name,
    source: item.body,
  })),
];
export const pageChange = z
  .object({
    id: z
      .string()
      .refine(
        (id) => pageFields.some((f) => f.id === id),
        "Choose a page section.",
      ),
    value: z.string().trim().min(1, "Enter the text to publish.").max(600),
  })
  .strict();

export function publishedCopy(saved: Record<string, string>) {
  const copy: Record<string, string> = {};
  for (const { id, source } of pageFields) {
    const value = saved[id];
    if (value && value !== source) copy[source] = value;
  }
  return copy;
}
