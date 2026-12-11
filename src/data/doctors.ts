import doctor1Img from "@/assets/doctor-1.jpg";
import doctor2Img from "@/assets/doctor-2.jpg";
import doctor3Img from "@/assets/doctor-3.jpg";

export interface ClinicDoctor {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  bio: string;
  licenseNote: string;
  image: string;
  alt: string;
  services: string[];
}

export const CLINIC_DOCTORS: ClinicDoctor[] = [
  {
    id: "dr-sara",
    name: "دکتر سارا",
    specialty: "متخصص پوست، مو و زیبایی",
    experience: "۱۲ سال سابقه بالینی (نمونه)",
    bio: "تمرکز بر جوان‌سازی طبیعی چهره، طراحی برنامه مراقبتی اختصاصی و تزریقات ایمن با رویکرد محافظه‌کارانه.",
    licenseNote: "پروفایل نمونه — کد نظام پزشکی فرضی",
    image: doctor1Img,
    alt: "تصویر پرتره نمونه دکتر سارا، متخصص پوست و زیبایی",
    services: ["بوتاکس", "فیلر طبیعی", "جوان‌سازی پوست"],
  },
  {
    id: "dr-reza",
    name: "دکتر رضا",
    specialty: "پزشک زیبایی و لیزر درمانی",
    experience: "۹ سال سابقه تخصصی (نمونه)",
    bio: "مشاوره و اجرای پروتکل‌های لیزر درمانی، PRP و درمان‌های ترکیبی ریزش مو با تجهیزات به‌روز.",
    licenseNote: "پروفایل نمونه — کد نظام پزشکی فرضی",
    image: doctor2Img,
    alt: "تصویر پرتره نمونه دکتر رضا، پزشک زیبایی و لیزر",
    services: ["لیزر موهای زائد", "پی‌آر‌پی", "مزوتراپی مو"],
  },
  {
    id: "dr-mina",
    name: "دکتر مینا",
    specialty: "پزشک زیبایی و مراقبت‌های پوستی",
    experience: "۸ سال سابقه بالینی (نمونه)",
    bio: "علاقه‌مند به پاکسازی علمی پوست، مزوتراپی شفاف‌سازی و همراهی مرحله‌به‌مرحله با مراجعین در طول درمان.",
    licenseNote: "پروفایل نمونه — کد نظام پزشکی فرضی",
    image: doctor3Img,
    alt: "تصویر پرتره نمونه دکتر مینا، پزشک مراقبت‌های پوستی",
    services: ["پاکسازی و فیشیال", "مزوتراپی پوست", "بوتاکس"],
  },
];