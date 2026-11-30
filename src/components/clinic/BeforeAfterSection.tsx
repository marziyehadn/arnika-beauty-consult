import { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import skinBeforeImg from "@/assets/skin-before.jpg";
import skinAfterImg from "@/assets/skin-after.jpg";
import { toPersianDigits } from "@/lib/jalali";
import { FadeUp } from "./MotionPrimitives";

export function BeforeAfterSection() {
  const [position, setPosition] = useState(52);
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(95, Math.max(5, Math.round(pct))));
  }, []);

  return (
    <section id="results" className="section-blush py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <FadeUp className="text-start lg:col-span-5">
          <h2 className="heading-section text-foreground">مقایسه قبل و بعد مراقبت پوستی</h2>
          <p className="mt-4 text-base leading-8 text-muted-foreground">
            با کشیدن دستگیره روی تصویر، تفاوت شفافیت و آبرسانی پوست را در یک تصویر شبیه‌سازی‌شده
            مشاهده کنید. در کلینیک آرنیکا بر تغییرات ظریف، تدریجی و متناسب با بافت طبیعی پوست تاکید
            می‌شود.
          </p>

          <div className="mt-6 rounded-3xl border border-border bg-card/85 p-5">
            <p className="text-sm font-bold text-foreground">نکته مسئولانه و آموزشی</p>
            <p className="mt-2 text-xs leading-7 text-muted-foreground">
              تصویر مقابل صرفاً «تصویر نمونه» برای نمایش قابلیت مقایسه است. نتایج واقعی خدمات زیبایی
              به نوع پوست، سن، سبک زندگی و رعایت مراقبت‌های خانگی بستگی دارد و هیچ نتیجه قطعی یا
              یکسانی برای همه افراد تضمین نمی‌شود.
            </p>
          </div>
        </FadeUp>

        <FadeUp delay={0.1} className="lg:col-span-7">
          <div className="clinic-card overflow-hidden rounded-3xl p-2.5 sm:p-3">
            <div
              ref={frameRef}
              dir="ltr"
              className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-2xl bg-secondary touch-none"
              onPointerDown={(e) => {
                setDragging(true);
                e.currentTarget.setPointerCapture(e.pointerId);
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (!dragging) return;
                updateFromClientX(e.clientX);
              }}
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
            >
              {/* After image (base layer) */}
              <img
                src={skinAfterImg}
                alt="تصویر نمونه بعد از جلسه آبرسانی و جوان‌سازی پوست"
                width={1024}
                height={768}
                loading="lazy"
                draggable={false}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />

              {/* Before image clipped cleanly */}
              <div
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                className="pointer-events-none absolute inset-0"
              >
                <img
                  src={skinBeforeImg}
                  alt="تصویر نمونه قبل از جلسه آبرسانی و جوان‌سازی پوست"
                  width={1024}
                  height={768}
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Labels */}
              <span
                dir="rtl"
                className="glass-panel pointer-events-none absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-bold text-foreground"
              >
                قبل • تصویر نمونه
              </span>
              <span
                dir="rtl"
                className="glass-panel pointer-events-none absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-bold text-foreground"
              >
                بعد • تصویر نمونه
              </span>

              {/* Vertical divider & handle */}
              <div
                style={{ left: `${position}%` }}
                className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-card shadow-md"
              >
                <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-primary bg-card text-primary shadow-lg">
                  <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* Accessible keyboard slider control */}
            <div className="mt-3 flex items-center justify-between gap-4 px-2 pb-1">
              <label htmlFor="before-after-range" className="text-xs font-medium text-muted-foreground">
                تنظیم مقایسه با کیبورد ({toPersianDigits(position)}٪)
              </label>
              <input
                id="before-after-range"
                type="range"
                min={5}
                max={95}
                value={position}
                onChange={(e) => setPosition(Number(e.target.value))}
                aria-label="اسلایدر مقایسه تصویر قبل و بعد نمونه"
                className="h-1.5 w-44 cursor-pointer accent-primary sm:w-56"
              />
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}