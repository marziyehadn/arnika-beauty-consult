import { describe, expect, it } from "vitest";
import { CLINIC_DOCTORS } from "@/data/doctors";

describe("sample doctor names", () => {
  it("shows only a first name after the title, never a full name", () => {
    for (const doctor of CLINIC_DOCTORS) {
      expect(doctor.name).toMatch(/^دکتر \S+$/);
    }
  });
});
