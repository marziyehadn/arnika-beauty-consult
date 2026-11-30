import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CLINIC_TESTIMONIALS } from "@/data/testimonials";
import { toPersianDigits } from "@/lib/jalali";
import { FadeUp } from "./MotionPrimitives";

export function TestimonialsSection() {
  const [startIdx, setStartIdx] = useState(0);
  const total = CLINIC_TESTIMONIALS.length;

  const visibleItems = [0, 1, 2].map((offset) => CLINIC_TESTIMONIALS[(startIdx + offset) % total]);

  const next = () => setStartIdx((prev) => (prev + 1) % total);
  const prev = () => setStartIdx((prev) => (prev - 1 + total) % total);

  return (
    <section aria-label="نظرات مراجعین" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <FadeUp className="max-w-2xl text-start">
            <h2 className="heading-section text-foreground">تجربه مراجعین کلینیک (نظرات نمونه)</h2>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              دیدگاه‌های زیر به‌صورت نمونه جهت نمایش بخش بازخورد مراجعین درج شده‌اند.
            </p>
          </FadeUp>

          <div className="flex items-center gap-2">
            <Button type="button" variant="outline" size="icon" onClick={prev} aria-label="نظر قبلی">
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button type="button" variant="outline" size="icon" onClick={next} aria-label="نظر بعدی">
              <ChevronLeft className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {visibleItems.map((item) =>
            item ? (
              <article
                key={item.id}
                className="clinic-card flex h-full flex-col justify-between rounded-3xl p-6 text-start"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`امتیاز ${toPersianDigits(item.rating)} از ۵`}
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className={`h-4 w-4 ${
                            starIdx < item.rating ? "fill-gold text-gold" : "text-border"
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-rose-soft/60" aria-hidden="true" />
                  </div>

                  <p className="mt-4 text-sm leading-8 text-foreground">«{item.quote}»</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4 text-xs">
                  <div>
                    <p className="font-bold text-foreground">{item.name}</p>
                    <p className="text-muted-foreground">{item.service}</p>
                  </div>
                  <span className="text-muted-foreground">{item.dateLabel}</span>
                </div>
              </article>
            ) : null,
          )}
        </div>
      </div>
    </section>
  );
}