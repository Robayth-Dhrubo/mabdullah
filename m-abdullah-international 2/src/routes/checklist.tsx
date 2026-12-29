import { createFileRoute } from "@tanstack/react-router";
import {
  Check,
  FileCheck2,
  Luggage,
  MapPinned,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";

import laosDeparture from "@/assets/company/laos-departure.jpg";
import { Band, PageClosing, useOfficeActions } from "@/components/site/blocks";
import { PageShell } from "@/components/site/page-shell";
import { useLocale, useLocalized, useT } from "@/lib/i18n";
import { checklist as rawChecklist } from "@/lib/process";

export const Route = createFileRoute("/checklist")({
  head: () => ({
    meta: [
      { title: "Pre-departure Checklist | M Abdullah International" },
      {
        name: "description",
        content:
          "What to carry, what to check before you fly, and what to do on arrival at your destination.",
      },
    ],
  }),
  component: ChecklistPage,
});

const icons: LucideIcon[] = [FileCheck2, Luggage, MapPinned];
const STORE = "mai_checklist";
const total = rawChecklist.flatMap((group) => group.items).length;

export function ChecklistPage() {
  const tr = useT();
  const number = new Intl.NumberFormat(useLocale());
  const checklist = useLocalized(rawChecklist);
  const { call, chat } = useOfficeActions();
  const [done, setDone] = useState<string[]>([]);

  // Ticks stay on this phone only, so a candidate can come back to them.
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(STORE) ?? "[]");
      if (Array.isArray(saved))
        setDone(saved.filter((key) => typeof key === "string"));
    } catch {
      // Private browsing can refuse storage. The list still works for the visit.
    }
  }, []);
  function toggle(key: string) {
    const next = done.includes(key)
      ? done.filter((item) => item !== key)
      : [...done, key];
    setDone(next);
    try {
      localStorage.setItem(STORE, JSON.stringify(next));
    } catch {
      // See above.
    }
  }

  return (
    <PageShell
      eyebrow="Before you fly"
      title="Leave nothing"
      accent="for the airport."
      intro="Tick each item as you finish it. Your list is saved on this device."
      image={laosDeparture}
      imageAlt="Five workers outside the airport before flying to Laos"
      whole="aspect-[3/2]"
    >
      <Band tone="sand">
        <div className="rounded-[1.5rem] bg-panel p-6 text-white sm:p-8">
          <div className="flex items-baseline justify-between gap-4">
            <p className="font-display text-2xl sm:text-3xl">
              {tr(done.length === total ? "Ready to fly." : "Your progress")}
            </p>
            <p className="font-display text-2xl text-cyan" role="status">
              <bdi dir="ltr">
                {number.format(done.length)} / {number.format(total)}
              </bdi>
            </p>
          </div>
          <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-brand-gradient transition-[width] duration-500"
              style={{ width: `${(done.length / total) * 100}%` }}
            />
          </div>
        </div>

        <div className="mt-4 grid items-start gap-4 md:grid-cols-3">
          {checklist.map((group, g) => {
            const Icon = icons[g]!;
            return (
              <section
                key={group.name}
                className="rounded-[1.5rem] bg-card p-6 sm:p-7"
              >
                <Icon
                  aria-hidden
                  className="size-9 text-primary"
                  strokeWidth={1.4}
                />
                <h2 className="mt-4 text-2xl font-normal">{tr(group.name)}</h2>
                <ul className="mt-5 divide-y">
                  {group.items.map((item, i) => {
                    const key = `${g}.${i}`;
                    const ticked = done.includes(key);
                    return (
                      <li key={key}>
                        <label className="flex min-h-14 cursor-pointer items-center gap-4 py-3">
                          <input
                            type="checkbox"
                            checked={ticked}
                            onChange={() => toggle(key)}
                            className="peer sr-only"
                          />
                          <span
                            aria-hidden
                            className="grid size-7 shrink-0 place-items-center rounded-full border-2 border-primary/40 text-transparent peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-primary"
                          >
                            <Check className="size-4" strokeWidth={3} />
                          </span>
                          <span
                            className={`leading-snug ${ticked ? "text-muted-foreground line-through" : "text-ink"}`}
                          >
                            {item}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </Band>

      <PageClosing
        title="Your employer or country"
        accent="may need more."
        body="We will tell you what applies to your contract."
        actions={[call, chat]}
      />
    </PageShell>
  );
}
