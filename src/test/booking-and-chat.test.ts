import { describe, expect, it } from "vitest";
import {
  bookingStep4Schema,
  getNext14Days,
  gregorianToJalali,
  toPersianDigits,
} from "@/lib/jalali";
import { CHAT_DISCLAIMER, getClinicChatReply } from "@/lib/chat-rules";

describe("Jalali calendar & booking validation rules", () => {
  it("converts Gregorian Nowruz 2026-03-21 to 1405-01-01", () => {
    expect(gregorianToJalali(2026, 3, 21)).toEqual({ jy: 1405, jm: 1, jd: 1 });
  });

  it("returns 14 upcoming days with Fridays marked disabled and zero open slots", () => {
    const days = getNext14Days(new Date(2026, 10, 30)); // Mon Nov 30 2026
    expect(days).toHaveLength(14);
    const fridays = days.filter((d) => d.isFriday);
    expect(fridays).toHaveLength(2);
    for (const fri of fridays) {
      expect(fri.slots.every((s) => !s.available)).toBe(true);
    }
  });

  it("accepts valid Iranian mobile numbers in both Latin and Persian digits", () => {
    const parsed = bookingStep4Schema.safeParse({
      fullName: "سارا محمدی",
      phone: "۰۹۱۲۳۴۵۶۷۸۹",
      acceptTerms: true,
    });
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.phone).toBe("09123456789");
    }
  });

  it("rejects invalid Iranian mobile numbers and unchecked clinic rules", () => {
    const badPhone = bookingStep4Schema.safeParse({
      fullName: "سارا محمدی",
      phone: "08123456789",
      acceptTerms: true,
    });
    expect(badPhone.success).toBe(false);

    const noTerms = bookingStep4Schema.safeParse({
      fullName: "سارا محمدی",
      phone: "09123456789",
      acceptTerms: false,
    });
    expect(noTerms.success).toBe(false);
  });

  it("formats digits to Persian numerals", () => {
    expect(toPersianDigits("1405/09/09")).toBe("۱۴۰۵/۰۹/۰۹");
  });
});

describe("Clinic chatbot keyword rules", () => {
  it("answers pricing questions with booking action and mandatory medical disclaimer", () => {
    const res = getClinicChatReply("قیمت خدمات چقدر است؟");
    expect(res.suggestedAction).toBe("open-booking");
    expect(res.disclaimer).toBe(CHAT_DISCLAIMER);
    expect(res.reply).toContain("۱۰٪");
  });

  it("answers working hours and notes Fridays are closed", () => {
    const res = getClinicChatReply("ساعت کاری کلینیک چیه؟");
    expect(res.reply).toContain("جمعه");
    expect(res.disclaimer).toBe(CHAT_DISCLAIMER);
  });
});