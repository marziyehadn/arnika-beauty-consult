import { describe, expect, it } from "vitest";
import { CLINIC_INFO } from "@/data/clinic";
import { buildBookingIcs } from "@/lib/jalali";

describe("Demo contact placeholders", () => {
  it("uses only zeroes for the clinic telephone and WhatsApp destination", () => {
    expect(CLINIC_INFO.phoneDisplay).toBe("۰۰۰-۰۰۰۰۰۰۰۰");
    expect(CLINIC_INFO.phoneHref).toBe("tel:00000000000");
    expect(CLINIC_INFO.whatsappHref).toBe("https://wa.me/00000000000");
  });

  it("uses a generic address instead of a clinic location", () => {
    expect(CLINIC_INFO.address).toBe("آدرس");
  });

  it("does not provide an email address", () => {
    expect(CLINIC_INFO.email).toBe("ایمیل");
  });

  it("exports only a generic calendar location", () => {
    const calendar = buildBookingIcs({
      serviceId: "facial", serviceName: "خدمت نمونه",
      doctorId: "any", doctorName: "پزشک نمونه",
      isoDate: "2026-12-12", jalaliDateLabel: "تاریخ نمونه", time: "10:00",
      fullName: "مراجع نمونه", phone: "00000000000", acceptTerms: true,
      trackingCode: "ARN-100000", createdAt: "2026-12-11T16:56:00Z",
    });
    expect(calendar.split("\r\n").find((line) => line.startsWith("LOCATION:"))).toBe("LOCATION:آدرس");
  });
});