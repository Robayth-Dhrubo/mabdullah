import { describe, expect, it } from "vitest";

import { countries } from "@/lib/countries";
import { noticePicture } from "@/lib/notice-picture";

describe("the photograph beside a notice", () => {
  it("shows the country the notice is about before its kind", () => {
    const qatar = countries.find(({ name }) => name === "Qatar")!;
    expect(noticePicture("Interview", "Qatar")).toBe(qatar.img);
    expect(noticePicture("Interview", "Vietnam")).toContain("vietnam");
    expect(noticePicture("Interview")).toContain("interviews");
  });
  it("shows none that would say something else", () => {
    expect(noticePicture("Candidate instruction")).toBeUndefined();
    expect(noticePicture("Deadline", "Bangladesh")).toBeUndefined();
  });
});
