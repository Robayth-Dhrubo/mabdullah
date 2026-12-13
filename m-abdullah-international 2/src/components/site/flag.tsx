import ae from "@/assets/flags/ae.png";
import al from "@/assets/flags/al.png";
import bh from "@/assets/flags/bh.png";
import it from "@/assets/flags/it.png";
import jo from "@/assets/flags/jo.png";
import kg from "@/assets/flags/kg.png";
import kw from "@/assets/flags/kw.png";
import lt from "@/assets/flags/lt.png";
import ly from "@/assets/flags/ly.png";
import my from "@/assets/flags/my.png";
import om from "@/assets/flags/om.png";
import qa from "@/assets/flags/qa.png";
import ro from "@/assets/flags/ro.png";
import rs from "@/assets/flags/rs.png";
import sa from "@/assets/flags/sa.png";
import sc from "@/assets/flags/sc.png";

/**
 * Country name to flag. Names match the ones used in the country and job data,
 * so a new destination needs an entry here as well as an image.
 */
const flags: Record<string, string> = {
  "Saudi Arabia": sa,
  "United Arab Emirates": ae,
  UAE: ae,
  Qatar: qa,
  Oman: om,
  Kuwait: kw,
  Bahrain: bh,
  Jordan: jo,
  Libya: ly,
  Italy: it,
  Romania: ro,
  Serbia: rs,
  Lithuania: lt,
  Albania: al,
  Kyrgyzstan: kg,
  Malaysia: my,
  Seychelles: sc,
};

function flagFor(country: string): string | undefined {
  return flags[country];
}

/**
 * Flag badge shown over a country photograph, as in the Figma designs: a small
 * 4:3 flag with a hairline white edge so it reads against a bright image.
 * The localized country name beside each flag is its accessible label.
 *
 * `size` is the badge width; height follows the 4:3 ratio.
 */
export function Flag({
  country,
  size = 40,
  className = "",
}: {
  country: string;
  size?: number;
  className?: string;
}) {
  const src = flagFor(country);
  if (!src) return null;

  return (
    <img
      src={src}
      alt=""
      width={size}
      height={Math.round(size * 0.75)}
      style={{ width: size, height: Math.round(size * 0.75) }}
      className={`shrink-0 rounded-[5px] object-cover ring-1 ring-white/55 shadow-[0_2px_6px_rgba(0,0,0,0.3)] ${className}`}
    />
  );
}
