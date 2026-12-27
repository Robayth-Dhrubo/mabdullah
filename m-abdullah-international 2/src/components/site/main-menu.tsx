import * as Menu from "@radix-ui/react-navigation-menu";
import { useRouterState } from "@tanstack/react-router";
import { ChevronDown, Plane } from "lucide-react";
import type { CSSProperties } from "react";

import companyPhoto from "@/assets/company/office-welcome.jpg";
import employersPhoto from "@/assets/recruitment-consultation.jpg";
import { useLocale, useT } from "@/lib/i18n";
import { direction, localePath } from "@/lib/language";
import {
  isGroup,
  type MainGroup,
  mainMenu,
  type NavLink,
} from "@/lib/site-nav";
import { SiteLink } from "./site-link";

const photos: Partial<Record<MainGroup["id"], string>> = {
  employers: employersPhoto,
  company: companyPhoto,
};

/** The page being read, without its language. */
export function useCurrentPath(): string {
  const path = useRouterState({ select: (state) => state.location.pathname });
  return localePath(path, "en").replace(/(?<=.)\/$/, "");
}

export const holds = (group: MainGroup, path: string) =>
  [...(group.route ?? []), ...group.links].some(({ to }) => to === path);

// A line under the word, on the lower edge of the bar, where its panel opens.
const entry =
  "relative flex min-h-20 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-ink-foreground transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-center after:scale-x-0 after:bg-cyan after:transition-transform after:duration-200 hover:text-cyan 2xl:text-[0.9375rem]";
const here = "text-cyan after:scale-x-100";

const panelLink =
  "font-display text-[1.375rem] leading-snug text-white decoration-cyan decoration-1 underline-offset-[7px] transition-colors hover:text-cyan hover:underline focus-visible:text-cyan aria-[current=page]:text-cyan";

/** The header on a wide screen: links, and groups that open below the bar. */
export function MainMenu({
  open,
  onOpen,
  className,
}: {
  /** The id of the open group, or nothing. */
  open: string;
  onOpen: (id: string) => void;
  className: string;
}) {
  const t = useT();
  const path = useCurrentPath();
  const last = mainMenu.length - 1;
  return (
    <Menu.Root
      value={open}
      onValueChange={onOpen}
      delayDuration={100}
      dir={direction(useLocale())}
      aria-label={t("Menu")}
      className={className}
    >
      <Menu.List className="flex flex-wrap items-center justify-end gap-x-5 2xl:gap-x-8">
        {mainMenu.map((item, index) =>
          isGroup(item) ? (
            <Menu.Item key={item.id} value={item.id}>
              <Menu.Trigger
                // The pointer already opened it on its way here.
                onClick={(event) => {
                  const { pointerType } = event.nativeEvent as PointerEvent;
                  if (open === item.id && pointerType === "mouse")
                    event.preventDefault();
                }}
                className={`group ${entry} ${(open ? open === item.id : holds(item, path)) ? here : ""} `}
              >
                {t(item.heading)}
                <ChevronDown
                  aria-hidden
                  className="size-4 opacity-70 transition-transform duration-200 group-data-[state=open]:rotate-180"
                />
              </Menu.Trigger>
              <Menu.Content
                onClick={(event) => {
                  if (
                    event.target instanceof Element &&
                    event.target.closest("a")
                  )
                    onOpen("");
                }}
                className="absolute inset-x-0 top-0 data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out motion-reduce:!animate-none"
              >
                <Panel group={item} path={path} />
              </Menu.Content>
            </Menu.Item>
          ) : (
            <Menu.Item key={item.label}>
              <SiteLink
                to={item.to}
                className={
                  index === last
                    ? "ms-1 inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-white px-5 text-sm 2xl:px-6 font-semibold text-ink transition-colors hover:bg-cyan"
                    : `${entry} aria-[current=page]:text-cyan aria-[current=page]:after:scale-x-100`
                }
              >
                {t(item.label)}
              </SiteLink>
            </Menu.Item>
          ),
        )}
      </Menu.List>

      <div className="absolute inset-x-0 top-full">
        <Menu.Viewport className="relative h-(--radix-navigation-menu-viewport-height) w-full overflow-hidden border-y border-white/15 bg-ink shadow-lift transition-[height] duration-200 ease-out data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:slide-in-from-top-2 motion-reduce:!animate-none motion-reduce:transition-none" />
      </div>
    </Menu.Root>
  );
}

function Panel({ group, path }: { group: MainGroup; path: string }) {
  const t = useT();
  if (group.route)
    return (
      <div className="container-x pb-7 pt-10">
        <Route stops={group.route} path={path} />
        <div className="mt-9 flex flex-wrap gap-x-10 border-t border-white/15 pt-4">
          {group.links.map((link) => (
            <SiteLink
              key={link.label}
              to={link.to}
              className="inline-flex min-h-11 items-center text-[0.9375rem] font-semibold text-white/80 underline-offset-[6px] hover:text-cyan hover:underline aria-[current=page]:text-cyan"
            >
              {t(link.label)}
            </SiteLink>
          ))}
        </div>
      </div>
    );
  return (
    <div className="container-x grid grid-cols-12 items-center gap-10 py-9">
      <ul className="col-span-7 grid grid-cols-2 gap-x-10 gap-y-1">
        {group.links.map((link) => (
          <li key={link.label}>
            <SiteLink
              to={link.to}
              className={`flex min-h-12 items-center ${panelLink}`}
            >
              {t(link.label)}
            </SiteLink>
          </li>
        ))}
      </ul>
      {photos[group.id] && (
        <img
          src={photos[group.id]}
          alt=""
          className="col-span-5 h-48 w-full rounded-2xl object-cover object-[50%_22%]"
        />
      )}
    </div>
  );
}

/**
 * The way abroad, from the first form to the first job, as a flight. The plane
 * waits at the page being read and flies to whichever stop is pointed at.
 */
function Route({ stops, path }: { stops: NavLink[]; path: string }) {
  const t = useT();
  const current = stops.findIndex(({ to }) => to === path);
  return (
    <ol
      className="menu-route relative grid grid-cols-4"
      style={{ "--here": Math.max(0, current) } as CSSProperties}
    >
      {stops.map((stop) => (
        <li key={stop.label} className="pe-6">
          <SiteLink
            to={stop.to}
            className={`block pt-11 before:absolute before:top-2.5 before:size-3 before:rounded-full before:border-2 before:border-white/60 before:bg-ink ${panelLink}`}
          >
            {t(stop.label)}
          </SiteLink>
        </li>
      ))}
      <li aria-hidden className="menu-route-plane">
        <Plane
          strokeWidth={1.5}
          className="size-6 rotate-45 fill-cyan text-ink rtl:-rotate-[135deg]"
        />
      </li>
    </ol>
  );
}
