import { z } from "zod";

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"] as const;
const JALALI_MONTHS = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
] as const;

const WEEKDAYS_FA = [
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنج‌شنبه",
  "جمعه",
  "شنبه",
] as const;

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)] ?? d);
}

export function normalizeDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (ch) => String(ch.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (ch) => String(ch.charCodeAt(0) - 0x0660))
    .replace(/[\s-]/g, "");
}

/** Accurate Gregorian to Jalali (Shamsi) date conversion */
export function gregorianToJalali(gy: number, gm: number, gd: number): { jy: number; jm: number; jd: number } {
  const gdm = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334] as const;
  const gy2 = gm > 2 ? gy + 1 : gy;
  let days =
    355666 +
    365 * gy +
    Math.floor((gy2 + 3) / 4) -
    Math.floor((gy2 + 99) / 100) +
    Math.floor((gy2 + 399) / 400) +
    gd +
    (gdm[gm - 1] ?? 0);
  let jy = -1595 + 33 * Math.floor(days / 12053);
  days %= 12053;
  jy += 4 * Math.floor(days / 1461);
  days %= 1461;
  if (days > 365) {
    jy += Math.floor((days - 1) / 365);
    days = (days - 1) % 365;
  }
  const jm = days < 186 ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30);
  const jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30);
  return { jy, jm, jd };
}

export interface BookingSlot {
  time: string;
  label: string;
  available: boolean;
}

export interface BookingDay {
  isoDate: string;
  jalaliYear: number;
  jalaliMonth: number;
  jalaliDay: number;
  monthName: string;
  weekdayName: string;
  fullLabel: string;
  isFriday: boolean;
  slots: BookingSlot[];
}

const BASE_SLOTS = ["10:00", "11:00", "12:00", "14:30", "16:00", "17:30", "19:00"] as const;

export function getNext14Days(baseDate: Date = new Date()): BookingDay[] {
  const days: BookingDay[] = [];
  for (let offset = 0; offset < 14; offset += 1) {
    const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + offset);
    const gy = d.getFullYear();
    const gm = d.getMonth() + 1;
    const gd = d.getDate();
    const { jy, jm, jd } = gregorianToJalali(gy, gm, gd);
    const weekdayIdx = d.getDay();
    const isFriday = weekdayIdx === 5;
    const monthName = JALALI_MONTHS[jm - 1] ?? "فروردین";
    const weekdayName = WEEKDAYS_FA[weekdayIdx] ?? "شنبه";
    const isoDate = `${gy}-${String(gm).padStart(2, "0")}-${String(gd).padStart(2, "0")}`;

    // Deterministic busy slots per day so users see realistic full vs open times
    const slots: BookingSlot[] = BASE_SLOTS.map((time, idx) => ({
      time,
      label: toPersianDigits(time),
      available: !isFriday && (offset + idx * 3) % 4 !== 0,
    }));

    days.push({
      isoDate,
      jalaliYear: jy,
      jalaliMonth: jm,
      jalaliDay: jd,
      monthName,
      weekdayName,
      fullLabel: `${weekdayName} ${toPersianDigits(jd)} ${monthName} ${toPersianDigits(jy)}`,
      isFriday,
      slots,
    });
  }
  return days;
}

export const IRAN_MOBILE_REGEX = /^09\d{9}$/;

export const bookingStep4Schema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, "لطفاً نام و نام خانوادگی خود را وارد کنید (حداقل ۳ حرف).")
    .max(80, "نام وارد شده بیش از حد طولانی است."),
  phone: z
    .string()
    .trim()
    .transform(normalizeDigits)
    .refine((val) => IRAN_MOBILE_REGEX.test(val), {
      message: "شماره موبایل معتبر نیست (مثال: ۰۹۱۲۳۴۵۶۷۸۹).",
    }),
  notes: z.string().trim().max(400, "توضیحات نباید بیشتر از ۴۰۰ کاراکتر باشد.").optional(),
  acceptTerms: z.boolean().refine((v) => v === true, {
    message: "برای ادامه، پذیرش قوانین کلینیک الزامی است.",
  }),
});

export const bookingApiSchema = z.object({
  serviceId: z.string().trim().min(1, "انتخاب خدمت الزامی است."),
  serviceName: z.string().trim().min(1),
  doctorId: z.string().trim().min(1),
  doctorName: z.string().trim().min(1),
  isoDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "تاریخ انتخابی معتبر نیست."),
  jalaliDateLabel: z.string().trim().min(1),
  time: z.string().regex(/^\d{2}:\d{2}$/, "ساعت انتخابی معتبر نیست."),
  fullName: z.string().trim().min(3).max(80),
  phone: z
    .string()
    .trim()
    .transform(normalizeDigits)
    .refine((val) => IRAN_MOBILE_REGEX.test(val), "شماره موبایل معتبر نیست."),
  notes: z.string().trim().max(400).optional(),
  acceptTerms: z.literal(true),
});

export type BookingPayload = z.infer<typeof bookingApiSchema>;

export interface SavedBooking extends BookingPayload {
  trackingCode: string;
  createdAt: string;
}

export function generateTrackingCode(): string {
  const bytes = new Uint32Array(1);
  crypto.getRandomValues(bytes);
  const num = 100000 + ((bytes[0] ?? 123456) % 900000);
  return `ARN-${num}`;
}

export function buildBookingIcs(booking: SavedBooking): string {
  const [yearStr, monthStr, dayStr] = booking.isoDate.split("-");
  const [hourStr, minStr] = booking.time.split(":");
  const startHour = Number(hourStr ?? "10");
  const endHour = String(startHour + 1).padStart(2, "0");
  const dtStamp = `${yearStr}${monthStr}${dayStr}T${hourStr}${minStr}00`;
  const dtEnd = `${yearStr}${monthStr}${dayStr}T${endHour}${minStr}00`;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Arnika Clinic Demo//FA",
    "BEGIN:VEVENT",
    `UID:${booking.trackingCode}@arnika-demo`,
    `DTSTART:${dtStamp}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:نوبت مشاوره کلینیک زیبایی آرنیکا - ${booking.serviceName}`,
    `DESCRIPTION:کد پیگیری: ${booking.trackingCode} | پزشک: ${booking.doctorName} | مراجع: ${booking.fullName}`,
    "LOCATION:تهران، الهیه، خیابان فرشته، کلینیک زیبایی آرنیکا (نمونه)",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}