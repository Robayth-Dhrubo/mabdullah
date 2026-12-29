/**
 * The soft colours behind a section: the green, teal and cyan of the logo,
 * drifting very slowly. Drawn with plain gradients, so it costs a phone little.
 */
export function Glow({
  from = "below",
}: {
  /** Rising from the lower edge, or resting in two opposite corners. */
  from?: "below" | "corners";
}) {
  return (
    <div aria-hidden className={`glow glow-${from}`}>
      <i />
      <i />
      <i />
      <i />
    </div>
  );
}
