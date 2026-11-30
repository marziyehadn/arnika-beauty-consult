import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownLeft, CalendarCheck, ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroClinicImg from "@/assets/hero-clinic.jpg";
import { SmartImage } from "./MotionPrimitives";

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 42]);
  const badgeY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -24]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="hero-mesh relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      {/* Soft organic blurred ambient shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 start-1/4 h-72 w-72 rounded-full bg-secondary/75 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 end-10 h-80 w-80 rounded-full bg-gold/20 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Copy column */}
        <div className="text-start lg:col-span-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/80 px-4 py-1.5 text-xs font-medium text-primary shadow-xs backdrop-blur-sm">
            <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            کلینیک تخصصی پوست، مو و زیبایی در محیطی آرام
          </p>

          <h1 className="heading-hero mt-6 text-foreground">
            زیبایی طبیعی شما، با{" "}
            <span className="text-primary">ظرافت علمی</span> و مراقبت اختصاصی
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
            در کلینیک زیبایی آرنیکا، هر برنامه مراقبتی با مشاوره دقیق پزشک آغاز می‌شود تا با تکیه
            بر تجهیزات روز و رویکردی متعادل، شادابی و سلامت پوست خود را با آرامش تجربه کنید.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button type="button" variant="hero" size="lg" onClick={onOpenBooking}>
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              رزرو مشاوره رایگان
            </Button>
            <Button type="button" variant="glass" size="lg" asChild>
              <a href="#services">
                مشاهده خدمات
                <ArrowDownLeft className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground sm:text-sm">
            <span>پاسخ‌گویی شفاف قبل از درمان</span>
            <span aria-hidden="true" className="text-border">•</span>
            <span>جلسه اول با ۱۰٪ تخفیف ویژه</span>
            <span aria-hidden="true" className="text-border">•</span>
            <span>وب‌سایت نمونه (دمو)</span>
          </div>
        </div>

        {/* Visual column with parallax & floating glass rating card */}
        <div className="relative lg:col-span-6">
          <motion.div
            style={{ y: imageY }}
            className="relative overflow-hidden rounded-3xl border border-border/80 bg-card p-2 shadow-xl"
          >
            <SmartImage
              src={heroClinicImg}
              alt="فضای آرام و مدرن کلینیک زیبایی آرنیکا با نور طبیعی و طراحی کرم و رزگلد"
              width={1280}
              height={960}
              priority
              wrapperClassName="aspect-[4/3] w-full rounded-[1.25rem]"
            />
          </motion.div>

          {/* Floating Glassmorphism Rating Card */}
          <motion.div
            style={{ y: badgeY }}
            className="glass-panel absolute -bottom-5 start-4 z-10 flex items-center gap-3.5 rounded-3xl px-5 py-3.5 sm:-bottom-6 sm:start-6"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold/20 text-gold-foreground">
              <Star className="h-5 w-5 fill-gold text-gold" aria-hidden="true" />
            </div>
            <div className="text-start">
              <div className="flex items-center gap-1.5">
                <span className="text-base font-extrabold text-foreground">امتیاز ۴.۹ از ۵</span>
                <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium text-primary">
                  نمونه
                </span>
              </div>
              <p className="text-xs leading-6 text-muted-foreground">
                بر اساس بازخورد مراجعین در مشاوره و خدمات
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}