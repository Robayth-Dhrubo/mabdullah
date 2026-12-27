import { useState } from "react";
import { cn } from "@/lib/utils";

export function TeamPortrait({
  name,
  photo,
  className,
}: {
  name: string;
  photo: string | null;
  className?: string;
}) {
  const [failed, setFailed] = useState<string | null>(null);
  const names = name.trim().split(/\s+/);
  return (
    <span
      aria-hidden
      className={cn(
        "grid shrink-0 place-items-center overflow-hidden rounded-full bg-[#d9efeb] font-display font-semibold uppercase text-primary",
        className,
      )}
    >
      {photo && photo !== failed ? (
        <img
          alt=""
          src={photo}
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-[50%_24%]"
          onError={() => setFailed(photo)}
        />
      ) : (
        <span translate="no">
          {names[0]?.[0]}
          {names.length > 1 ? names.at(-1)?.[0] : ""}
        </span>
      )}
    </span>
  );
}
