/**
 * The training centre at work, from its own Facebook page (Raabed Technical
 * Training & Language Center). Cropped and made a little lighter, nothing
 * else. Pictures there that show another agency's banner stay off this site.
 */
import bench from "@/assets/training/bench.webp";
import block from "@/assets/training/block.webp";
import blocks from "@/assets/training/blocks.webp";
import briefing from "@/assets/training/briefing.webp";
import classroom from "@/assets/training/classroom.webp";
import floor from "@/assets/training/floor.webp";
import frame from "@/assets/training/frame.webp";
import lesson from "@/assets/training/lesson.webp";
import measure from "@/assets/training/measure.webp";
import plaster from "@/assets/training/plaster.webp";
import steel from "@/assets/training/steel.webp";
import wall from "@/assets/training/wall.webp";
import welding from "@/assets/training/welding.webp";
import workshop from "@/assets/training/workshop.webp";

const photo = (
  src: string,
  width: number,
  height: number,
  when: string,
  alt: string,
) => ({ src, width, height, when, alt });

export type TrainingPhoto = ReturnType<typeof photo>;

export const training = {
  lesson: photo(
    lesson,
    1211,
    908,
    "August 2025",
    "An instructor explains a weld to his students",
  ),
  steel: photo(
    steel,
    1211,
    632,
    "October 2026",
    "Trainees tying steel for a concrete beam",
  ),
  blocks: photo(
    blocks,
    1130,
    848,
    "December 2026",
    "Trainees building block walls",
  ),
  plaster: photo(
    plaster,
    681,
    610,
    "November 2026",
    "A trainee plastering a wall",
  ),
  welding: photo(
    welding,
    1211,
    848,
    "August 2025",
    "Welding practice in the workshop",
  ),
  measure: photo(
    measure,
    1111,
    833,
    "October 2026",
    "Measuring the steel before it is cut",
  ),
  workshop: photo(
    workshop,
    1070,
    778,
    "October 2026",
    "Trainees at work in the training centre workshop",
  ),
  classroom: photo(
    classroom,
    985,
    788,
    "November 2026",
    "A full classroom at the training centre",
  ),
  block: photo(
    block,
    681,
    640,
    "November 2026",
    "A trainee finishing a block wall",
  ),
  briefing: photo(
    briefing,
    1160,
    868,
    "October 2026",
    "A briefing on the workshop floor",
  ),
  bench: photo(
    bench,
    1011,
    658,
    "October 2026",
    "Bending steel at the workbench",
  ),
  frame: photo(
    frame,
    800,
    600,
    "December 2026",
    "Four trainees with the steel frame they tied",
  ),
  wall: photo(
    wall,
    1000,
    750,
    "October 2026",
    "Trainees behind the brick wall they built",
  ),
  floor: photo(
    floor,
    1080,
    870,
    "October 2026",
    "Trainees with the brick floor they laid",
  ),
};

export const trainingPhotos: readonly TrainingPhoto[] = Object.values(training);

/** The picture that belongs to a course, by the words the office uses. */
const byTrade: [RegExp, TrainingPhoto][] = [
  [/weld|fabricat/, training.lesson],
  [/plaster|paint/, training.plaster],
  [/mason|brick|block|til(e|ing)/, training.blocks],
  [/steel|rebar|rod|construct|scaffold|concrete/, training.steel],
  [/language|english|arabic|russian|japanese|korean/, training.classroom],
];
export const coursePhoto = (slug: string) =>
  byTrade.find(([words]) => words.test(slug))?.[1] ?? training.workshop;
