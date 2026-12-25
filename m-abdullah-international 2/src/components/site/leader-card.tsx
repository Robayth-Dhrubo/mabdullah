import type { Leader } from "@/lib/company";

/** Initials stand in for a portrait until the company supplies one. */
function initials(name: string) {
  const words = name.split(/\s+/).filter(Boolean);
  return [words[0], words.at(-1)].map((word) => word?.[0] ?? "").join("");
}

export function LeaderCard({
  person,
  accent = false,
}: {
  person: Leader;
  accent?: boolean;
}) {
  return (
    <article
      className={`flex flex-col gap-6 rounded-[1.5rem] p-6 sm:flex-row sm:items-center sm:p-8 ${accent ? "bg-ink text-white" : "bg-secondary"}`}
    >
      <span
        aria-hidden
        translate="no"
        className={`grid size-24 shrink-0 place-items-center rounded-full font-display text-3xl sm:size-28 sm:text-4xl ${accent ? "bg-brand-gradient text-ink" : "bg-primary text-white"}`}
      >
        {initials(person.name)}
      </span>
      <div className="min-w-0">
        <p className={`eyebrow ${accent ? "text-cyan" : "text-primary"}`}>
          {person.role}
        </p>
        <h3
          className={`mt-2 text-2xl font-normal sm:text-[1.75rem] ${accent ? "!text-white" : ""}`}
        >
          {person.name}
        </h3>
        <p
          className={`mt-2 leading-relaxed ${accent ? "text-white/75" : "text-muted-foreground"}`}
        >
          {person.bio}
        </p>
        {person.education && (
          <p
            className={`mt-2 text-sm ${accent ? "text-white/60" : "text-muted-foreground"}`}
          >
            {person.education}
          </p>
        )}
      </div>
    </article>
  );
}
