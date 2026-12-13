import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useT } from "@/lib/i18n";
import type { MenuGroup } from "@/lib/site-nav";
import { SiteLink } from "./site-link";

// On phones the most-used menu links are above the groups. Keep a single
// keyboard-accessible list per group across mobile and desktop layouts.
export function NavGroup({
  group,
  demo,
  shortcuts = [],
}: {
  group: MenuGroup;
  demo: boolean;
  shortcuts?: string[];
}) {
  const t = useT();
  const id = useId();
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="min-w-0 border-t sm:border-0">
      <button
        type="button"
        aria-controls={id}
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
        className="flex min-h-12 w-full items-center justify-between gap-2 text-start font-semibold text-ink sm:hidden"
      >
        {t(group.heading)}
        <ChevronDown className={expanded ? "size-4 rotate-180" : "size-4"} />
      </button>
      <p className="eyebrow mb-2 hidden text-primary sm:block">
        {t(group.heading)}
      </p>
      <ul id={id} className={expanded ? "pb-3 sm:pb-0" : "hidden sm:block"}>
        {group.links.map((link) => (
          <li
            key={link.label}
            className={
              link.to && shortcuts.includes(link.to)
                ? "hidden sm:block"
                : undefined
            }
          >
            <SiteLink
              to={link.to}
              className="flex min-h-11 items-center text-[0.95rem] font-medium leading-snug text-ink hover:text-primary hover:underline sm:min-h-8 sm:py-1"
            >
              {t(
                demo && link.to === "/apply" ? "Application demo" : link.label,
              )}
            </SiteLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
