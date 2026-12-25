import {
  ChefHat,
  Forklift,
  HardHat,
  HeartPulse,
  Shirt,
  Truck,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  construction: HardHat,
  "machinery-operators": Forklift,
  "transport-and-cleaning": Truck,
  hospitality: ChefHat,
  "healthcare-support": HeartPulse,
  "textiles-and-support-roles": Shirt,
};

/** A trade group the office adds later gets a wrench until it has its own. */
export function TradeIcon({
  slug,
  className = "size-9 text-cyan",
}: {
  slug: string;
  className?: string;
}) {
  const Icon = icons[slug] ?? Wrench;
  return <Icon aria-hidden className={className} strokeWidth={1.4} />;
}
