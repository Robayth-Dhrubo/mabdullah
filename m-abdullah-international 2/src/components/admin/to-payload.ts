import type { EditorValues } from "./editor";

/** Turns an editor's raw values into what a Zod schema expects. */
export function toPayload(
  values: EditorValues,
  lineFields: string[] = [],
): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(values)) {
    if (lineFields.includes(key)) {
      out[key] = typeof value === "string" ? value : "";
      continue;
    }
    out[key] = value === "" ? undefined : value;
  }
  return out;
}
