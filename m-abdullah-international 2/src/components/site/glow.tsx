/**
 * The soft colours behind a section: the green, teal and cyan of the logo,
 * drifting very slowly. Drawn with plain gradients, so it costs a phone little.
 */
export function Glow({
  from = "below",
  dark = false,
}: {
  /** Rising from the lower edge, or resting in two opposite corners. */
  from?: "below" | "corners";
  dark?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={`glow glow-${from} ${dark ? "glow-dark" : "glow-light"}`}
    >
      <i />
      <i />
      <i />
      <i />
    </div>
  );
}
