import { CLINIC_INFO } from "@/data/clinic";

export interface ChatReplyPayload {
  reply: string;
  suggestedAction?: "open-booking";
  quickReplies: string[];
  disclaimer: string;
}

export const CHAT_DISCLAIMER = "این چت‌بات راهنمای عمومی است و جایگزین مشاوره پزشکی نیست.";

export const DEFAULT_QUICK_REPLIES = [
  "قیمت خدمات",
  "رزرو نوبت",
  "ساعت کاری",
  "آدرس",
  "صحبت با مشاور",
];

/**
 * Rule-based responder structured cleanly so an AI model call can replace this function
 * inside `/api/chat` later without changing the frontend contract.
 */
export function getClinicChatReply(rawMessage: string): ChatReplyPayload {
  const msg = rawMessage.trim().toLowerCase();

  if (/قیمت|هزینه|تعرفه|پکیج|تخفیف/.test(msg)) {
    return {
      reply:
        "تعرفه‌های نمونه در کلینیک آرنیکا: پاکسازی پوست از ۱,۲۰۰,۰۰۰ تومان، لیزر فول‌بادی از ۸۵۰,۰۰۰ تومان، بوتاکس از ۱,۸۰۰,۰۰۰ تومان و فیلر از ۳,۹۰۰,۰۰۰ تومان است. مشاوره اولیه رایگان بوده و جلسه اول شامل ۱۰٪ تخفیف است. برای برآورد دقیق، نوبت مشاوره رایگان رزرو کنید.",
      suggestedAction: "open-booking",
      quickReplies: ["رزرو نوبت", "ساعت کاری", "صحبت با مشاور"],
      disclaimer: CHAT_DISCLAIMER,
    };
  }

  if (/نوبت|رزرو|وقت|مشاوره رایگان|تقویم/.test(msg)) {
    return {
      reply:
        "می‌توانید همین حالا در کمتر از یک دقیقه نوبت مشاوره رایگان خود را به صورت آنلاین و با تقویم شمسی ثبت کنید. روی دکمه «شروع رزرو آنلاین» زیر کلیک نمایید.",
      suggestedAction: "open-booking",
      quickReplies: ["قیمت خدمات", "ساعت کاری", "آدرس"],
      disclaimer: CHAT_DISCLAIMER,
    };
  }

  if (/ساعت|زمان|باز|جمعه|تعطیل/.test(msg)) {
    return {
      reply: `ساعت کاری کلینیک زیبایی آرنیکا: ${CLINIC_INFO.hours}. برای جلوگیری از معطلی، رزرو قبلی توصیه می‌شود.`,
      quickReplies: ["رزرو نوبت", "آدرس", "قیمت خدمات"],
      disclaimer: CHAT_DISCLAIMER,
    };
  }

  if (/آدرس|کجا|لوکیشن|نقشه|مسیر|فرشته|الهیه/.test(msg)) {
    return {
      reply: `نشانی کلینیک: ${CLINIC_INFO.address}. همچنین می‌توانید از بخش تماس در پایین صفحه جزئیات دسترسی را ببینید.`,
      quickReplies: ["ساعت کاری", "رزرو نوبت", "صحبت با مشاور"],
      disclaimer: CHAT_DISCLAIMER,
    };
  }

  if (/مشاور|تماس|تلفن|پشتیبانی|واتساپ|صحبت/.test(msg)) {
    return {
      reply: `برای گفت‌وگو با مشاور پذیرش می‌توانید با شماره ${CLINIC_INFO.phoneDisplay} تماس بگیرید یا از فرم «درخواست تماس سریع» در صفحه استفاده کنید تا در اولین فرصت با شما تماس بگیریم.`,
      suggestedAction: "open-booking",
      quickReplies: ["رزرو نوبت", "ساعت کاری", "آدرس"],
      disclaimer: CHAT_DISCLAIMER,
    };
  }

  if (/بوتاکس|فیلر|لیزر|مزوتراپی|پاکسازی|پی‌آر‌پی|prp|باردار|عوارض/.test(msg)) {
    return {
      reply:
        "انتخاب روش مناسب، آمادگی‌های قبل از جلسه و بررسی شرایطی مانند بارداری یا مصرف دارو نیازمند ارزیابی مستقیم توسط پزشک است. پیشنهاد می‌کنیم نوبت مشاوره اولیه رایگان رزرو کنید تا پزشک راهنمایی دقیق ارائه دهد.",
      suggestedAction: "open-booking",
      quickReplies: ["رزرو نوبت", "قیمت خدمات", "صحبت با مشاور"],
      disclaimer: CHAT_DISCLAIMER,
    };
  }

  return {
    reply:
      "خوش آمدید به دستیار راهنمای کلینیک زیبایی آرنیکا! برای اطلاع از قیمت‌های نمونه، ساعت کاری، آدرس یا ثبت نوبت مشاوره رایگان می‌توانید یکی از گزینه‌های زیر را انتخاب کنید.",
    quickReplies: DEFAULT_QUICK_REPLIES,
    disclaimer: CHAT_DISCLAIMER,
  };
}