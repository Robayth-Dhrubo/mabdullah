import { createContext, useContext } from "react";

import { allows, type Area, type Level } from "@/lib/access";
import type { StaffMember } from "@/lib/domain";

/** Whoever is signed in. Without a provider, nothing can be changed. */
export const StaffContext = createContext<StaffMember | null>(null);

/** Whether the page being shown may be changed, set by AdminPage. */
export const EditableContext = createContext(true);

/** For showing the right buttons. The server makes the actual decision. */
export function useAllowed(area: Area | undefined, level: Level): boolean {
  const staff = useContext(StaffContext);
  return !area || Boolean(staff && allows(staff, area, level));
}

export const useEditable = () => useContext(EditableContext);

/** In-memory search keeps applicant names out of URLs. */
export const SearchContext = createContext({ query: "", clear: () => {} });
