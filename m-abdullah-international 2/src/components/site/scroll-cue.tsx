import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";

import { useT } from "@/lib/i18n";

/**
 * Says that there is more below. It stands in the middle at the foot of the
 * opening, or of the screen where the opening is taller, and goes away once
 * somebody has begun to scroll.
 */
export function ScrollCue({
  to = "next",
  className = "",
}: {
  /** The id of the part it leads to. */
  to?: string;
  className?: string;
}) {
  const tr = useT();
  const [begun, setBegun] = useState(false);
  useEffect(() => {
    const read = () => setBegun(window.scrollY > 60);
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, []);
  return (
    <div data-begun={begun} className={`scroll-cue ${className}`}>
      <a href={"#" + to} aria-label={tr("Scroll to the next section")}>
        <span className="scroll-cue-ring">
          <ArrowDown aria-hidden className="size-5" strokeWidth={1.6} />
        </span>
        <span className="eyebrow">{tr("Scroll")}</span>
      </a>
    </div>
  );
}
