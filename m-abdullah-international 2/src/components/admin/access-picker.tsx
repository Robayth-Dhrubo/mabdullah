import {
  accessPresets,
  type Access,
  allows,
  type Area,
  areaGroups,
  areaInfo,
  areas,
  type Level,
  tidyAccess,
} from "@/lib/access";
import type { StaffMember } from "@/lib/domain";

const levels: { value: Level | "none"; label: string }[] = [
  { value: "none", label: "None" },
  { value: "view", label: "View" },
  { value: "edit", label: "Change" },
];

/** One line for each part of the portal: no access, may view, or may change. */
export function AccessPicker({
  value,
  giver,
  onChange,
}: {
  value: Access;
  /** Nobody can hand out more than they have. */
  giver: StaffMember;
  onChange: (access: Access) => void;
}) {
  const set = (area: Area, level: Level | "none") => {
    const next = { ...value };
    if (level === "none") delete next[area];
    else next[area] = level;
    onChange(tidyAccess(next));
  };
  const presets = accessPresets.filter(({ access }) =>
    areas.every((area) => !access[area] || allows(giver, area, access[area])),
  );

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="me-1 text-sm text-muted-foreground">Quick fill</span>
        {[...presets, { label: "Clear", access: {} }].map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => onChange(preset.access)}
            className="h-11 rounded-full border bg-card px-4 text-sm font-semibold text-ink transition-colors hover:border-primary/40 hover:text-primary"
          >
            {preset.label}
          </button>
        ))}
      </div>

      {areaGroups.map((group) => (
        <section key={group} className="mt-7">
          <h4 className="text-xs font-semibold text-muted-foreground">
            {group}
          </h4>
          <div className="mt-1 divide-y">
            {areas
              .filter(
                (area) =>
                  areaInfo[area].group === group && !areaInfo[area].hidden,
              )
              .map((area) => (
                <AccessRow
                  key={area}
                  area={area}
                  level={value[area] ?? "none"}
                  giver={giver}
                  closed={area === "cvs" && !value.applications}
                  onChange={(level) => set(area, level)}
                />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function AccessRow({
  area,
  level,
  giver,
  closed,
  onChange,
}: {
  area: Area;
  level: Level | "none";
  giver: StaffMember;
  /** Makes no sense until another part is open. */
  closed: boolean;
  onChange: (level: Level | "none") => void;
}) {
  const { label, note, viewOnly } = areaInfo[area];
  const noteId = "access-note-" + area;
  return (
    <fieldset
      className="min-w-0 py-3"
      aria-describedby={note || closed ? noteId : undefined}
    >
      <legend className="sr-only">{label}</legend>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5">
        <div className="min-w-0 flex-1 basis-56">
          <p aria-hidden className="text-sm font-semibold text-ink">
            {label}
          </p>
          {(note || closed) && (
            <p id={noteId} className="mt-0.5 text-xs text-muted-foreground">
              {closed ? "Open Applications first." : note}
            </p>
          )}
        </div>
        <div className="flex shrink-0 rounded-full bg-secondary p-1">
          {levels
            .filter(({ value }) => !viewOnly || value !== "edit")
            .map((option) => (
              <label
                key={option.value}
                // Only access that was given is green, so it can be seen at a glance.
                className={`relative inline-flex min-h-11 cursor-pointer items-center rounded-full px-3 py-2 text-sm sm:px-4 font-semibold leading-5 text-muted-foreground transition-colors hover:text-ink ${option.value === "none" ? "has-[:checked]:bg-card has-[:checked]:text-ink" : "has-[:checked]:bg-primary has-[:checked]:text-primary-foreground"} has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-40 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2`}
              >
                <input
                  type="radio"
                  name={"access-" + area}
                  value={option.value}
                  checked={level === option.value}
                  disabled={
                    option.value !== "none" &&
                    (closed || !allows(giver, area, option.value))
                  }
                  onChange={() => onChange(option.value)}
                  className="sr-only"
                />
                {option.label}
              </label>
            ))}
        </div>
      </div>
    </fieldset>
  );
}
