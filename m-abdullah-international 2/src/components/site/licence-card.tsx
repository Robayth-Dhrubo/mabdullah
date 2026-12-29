import type { ReactNode } from "react";

import logo from "@/assets/mabdullah-logo.png";
import { useT } from "@/lib/i18n";

/** The licence itself: whose it is, its number and who issued it. */
export function LicenceCard({ children }: { children?: ReactNode }) {
  const tr = useT();
  return (
    <div className="rounded-[2rem] bg-panel p-3 text-white shadow-lift sm:p-4">
      <div className="relative overflow-hidden rounded-[1.4rem] border border-white/25 px-6 py-10 text-center sm:px-10 sm:py-14">
        <img
          src={logo}
          alt=""
          width={72}
          height={72}
          className="mx-auto size-16"
        />
        <p className="eyebrow mt-6 text-cyan">{tr("Recruitment licence")}</p>
        <p
          translate="no"
          className="mt-4 font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-none"
        >
          RL No. 2205
        </p>
        <p className="mt-5 text-lg text-white/75">
          {tr("Government of Bangladesh")}
        </p>
        {children}
      </div>
    </div>
  );
}
