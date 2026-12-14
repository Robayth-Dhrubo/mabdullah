import { hubs } from "./destination-hubs";
import type { Destination } from "./domain";
import { MAP_VIEW } from "./route-map";
import { slugify } from "./utils";

export type Point = [number, number];

type Hub = { code: string; name: string; location: Point };

const aliases: Record<string, string[]> = {
  AE: ["UAE"],
  BA: ["Bosnia"],
  BN: ["Brunei Darussalam"],
  CD: ["DR Congo", "Democratic Republic of the Congo", "DRC"],
  CG: ["Republic of the Congo", "Congo"],
  CI: ["Ivory Coast"],
  CZ: ["Czech Republic"],
  GB: ["UK", "Great Britain", "Britain", "England"],
  HK: ["Hong Kong"],
  KR: ["Republic of Korea", "Korea South", "Korea Republic of"],
  KP: ["Democratic People's Republic of Korea"],
  LA: ["Lao PDR"],
  MK: ["Macedonia"],
  MM: ["Myanmar", "Burma"],
  MO: ["Macau", "Macao"],
  NL: ["Holland"],
  NZ: ["Aotearoa"],
  PS: ["Palestine"],
  RU: ["Russian Federation"],
  SA: ["KSA"],
  SZ: ["Swaziland"],
  TR: ["Turkey"],
  US: ["United States of America"],
  VN: ["Viet Nam"],
};

const key = (value: string) =>
  slugify(value.replace(/&/g, " and ")).replaceAll("-", "");
const lookup = new Map<string, Hub>();
export const mapCountryNames: string[] = [];
for (const [code, iso3, name, lon, lat] of hubs) {
  if (code === "BD") continue; // Dhaka is the origin.
  mapCountryNames.push(name);
  const hub = { code, name, location: [lon, lat] as Point };
  for (const label of [
    name,
    slugify(name),
    code,
    iso3,
    ...(aliases[code] ?? []),
  ])
    lookup.set(key(label), hub);
}

/** Staff can keep a custom display name and use an ISO code as the key. */
export function countryHub(name: string, slug = "") {
  return lookup.get(key(name)) ?? lookup.get(key(slug));
}

export const destinationRegions = [
  "Gulf",
  "Middle East",
  "North Africa",
  "Europe",
  "Central Asia",
  "Southeast Asia",
  "South Asia",
  "East Asia",
  "Asia",
  "Africa",
  "North America",
  "South America",
  "Oceania",
];

function coordinates([lon, lat]: Point): Point {
  return [
    (lon - MAP_VIEW.lonMin) * MAP_VIEW.scale,
    (MAP_VIEW.latMax - lat) * MAP_VIEW.scale,
  ];
}

/** Keep the original frame until a published hub needs more room. All layers
 * share one uniform scale so each arrow still meets its pin after zooming out. */
export function routeLayout(
  destinations: Pick<
    Destination,
    "name" | "slug" | "active" | "isTarget" | "region"
  >[],
) {
  const points = destinations.flatMap((d) => {
    if (!d.active || d.isTarget) return [];
    const hub = countryHub(d.name, d.slug);
    return hub ? [{ ...d, hub }] : [];
  });
  const { width, height, scale: units } = MAP_VIEW;
  let left = 0,
    top = 0,
    right: number = width,
    bottom: number = height;
  for (const { hub } of points) {
    const [x, y] = coordinates(hub.location);
    left = Math.min(left, x - 95);
    top = Math.min(top, y - 95);
    right = Math.max(right, x + 95);
    bottom = Math.max(bottom, y + 95);
  }
  const scale = Math.min(width / (right - left), height / (bottom - top));
  const dx = (width - (left + right) * scale) / 2;
  const dy = (height - (top + bottom) * scale) / 2;
  const project = (location: Point): Point => {
    const [x, y] = coordinates(location);
    return [dx + x * scale, dy + y * scale];
  };
  const [x, y] = project([-180, 90]);
  return {
    project,
    scale,
    origin: project([90.4, 23.8]),
    world:
      scale < 1
        ? { x, y, width: 360 * units * scale, height: 180 * units * scale }
        : null,
    dotTransform: "translate(" + dx + " " + dy + ") scale(" + scale + ")",
    plotted: points.map(({ name, slug, region, hub }) => ({
      name,
      slug,
      region,
      canonical: hub.name,
      point: project(hub.location),
    })),
  };
}

export function routeTo([x1, y1]: Point, [x2, y2]: Point) {
  const lift = Math.hypot(x2 - x1, y2 - y1) * 0.28;
  const controlY = Math.max(30, (y1 + y2) / 2 - lift);
  return `M${x1} ${y1} Q${(x1 + x2) / 2} ${controlY} ${x2} ${y2}`;
}
