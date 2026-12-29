/** The company's own photographs, cut to the diamonds they are shown in. */
const files = import.meta.glob<string>("../assets/mosaic/*.webp", {
  eager: true,
  import: "default",
  query: "?url",
});
const pick = (size: "big" | "one", names: string) =>
  names.split(" ").map((name) => {
    const url = files[`../assets/mosaic/${size}-${name}.webp`];
    if (!url) throw new Error("There is no photograph " + name);
    return url;
  });

// In the order below they fill the diamonds, so that no two alike touch.

/** From the training centre to the airport and the job site. */
export const atWork = {
  large: pick(
    "big",
    "tying site brick departure lesson arrival plaster measure",
  ),
  small: pick(
    "one",
    "helmet-1 departure-4 mason site-1 lesson arrival-2 plaster interview hall-circle site-3 weld departure-2 bench trowel " +
      "helmet-2 site-4 measure office tie-faces arrival-3 block road-1 students helmet-3 site-2 tie-hands departure-3 brief bead plaster-stand shirt wall",
  ),
};

/** Only the training centre. */
export const atTheCentre = {
  large: pick(
    "big",
    "lesson tying brick measure plaster weld block rebar bench brief",
  ),
  small: pick(
    "one",
    "helmet-1 mason teacher weld plaster floor bead block hall-circle wall students bench trowel tie-left " +
      "helmet-3 measure lesson brief-group plaster-stand tie-faces mason-back lesson-group bench-2 wall-2 hall line tie-hands brief bench-3 helmet-2 tie-help",
  ),
};
