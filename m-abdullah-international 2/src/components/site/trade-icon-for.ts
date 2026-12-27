import {
  BriefcaseBusiness,
  Boxes,
  BrickWall,
  Building2,
  ChefHat,
  Droplets,
  Factory,
  Flame,
  Forklift,
  HardHat,
  HeartPulse,
  Shirt,
  Sparkles,
  Sprout,
  TreePalm,
  Truck,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

const icons: [RegExp, LucideIcon][] = [
  [/construction/i, HardHat],
  [/driver|transport/i, Truck],
  [/clean/i, Sparkles],
  [/hospitality|cook|kitchen/i, ChefHat],
  [/maintenance/i, Wrench],
  [/facility/i, Building2],
  [/machinery|operator/i, Forklift],
  [/health|care/i, HeartPulse],
  [/plantation/i, TreePalm],
  [/agricultur|farm/i, Sprout],
  [/electric/i, Zap],
  [/plumb/i, Droplets],
  [/manufactur|factory/i, Factory],
  [/garment|textile|sewing/i, Shirt],
  [/weld/i, Flame],
  [/mason/i, BrickWall],
  [/logistic|warehouse/i, Boxes],
];

/** Staff type the trades of a country themselves, so the word decides. */
export const tradeIconFor = (trade: string): LucideIcon =>
  icons.find(([words]) => words.test(trade))?.[1] ?? BriefcaseBusiness;
