import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useT } from "@/lib/i18n";
import type { MenuGroup } from "@/lib/site-nav";
import { SiteLink } from "./site-link";

/** A footer column. On phones it folds, with one list for every layout. */
export function NavGroup({ group }: { group: MenuGroup }) {
  const t = useT();
  const id = useId();
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="min-w-0 border-t border-white/15 sm:border-0">
      <button
        type="button"
        aria-controls={id}
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
        className="flex min-h-12 w-full items-center justify-between gap-2 text-start font-semibold text-white sm:hidden"
      >
        {t(group.heading)}
        <ChevronDown className={expanded ? "size-4 rotate-180" : "size-4"} />
      </button>
      <p className="mb-3 hidden font-semibold text-white sm:block">
        {t(group.heading)}
      </p>
      <ul id={id} className={expanded ? "pb-3 sm:pb-0" : "hidden sm:block"}>
        {group.links.map((link) => (
          <li key={link.label}>
            <SiteLink
              to={link.to}
              className="flex min-h-11 items-center text-[0.95rem] font-medium leading-snug text-white/75 hover:text-white hover:underline sm:min-h-8 sm:py-1"
            >
              {t(link.label)}
            </SiteLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
