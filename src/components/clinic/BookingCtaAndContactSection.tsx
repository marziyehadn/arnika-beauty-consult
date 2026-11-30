import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CalendarCheck, CheckCircle2, Clock, Mail, MapPin, Phone, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CLINIC_INFO } from "@/data/clinic";
import { IRAN_MOBILE_REGEX, normalizeDigits, type SavedBooking, toPersianDigits } from "@/lib/jalali";
import { FadeUp } from "./MotionPrimitives";

const callbackSchema = z.object({
  name: z.string().trim().min(2, "لطفاً نام خود را وارد کنید.").max(60, "نام بسیار طولانی است."),
  phone: z
    .string()
    .trim()
    .transform(normalizeDigits)
    .refine((v) => IRAN_MOBILE_REGEX.test(v), "شماره موبایل معتبر وارد کنید (مثال: ۰۹۱۲۳۴۵۶۷۸۹)."),
});

type CallbackFormValues = z.input<typeof callbackSchema>;

interface BookingCtaAndContactSectionProps {
  onOpenBooking: () => void;
  savedBookings: SavedBooking[];
}

export function BookingCtaAndContactSection({
  onOpenBooking,
  savedBookings,
}: BookingCtaAndContactSectionProps) {
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CallbackFormValues>({
    resolver: zodResolver(callbackSchema),
    defaultValues: { name: "", phone: "" },
  });

  const onSubmit = (data: CallbackFormValues) => {
    setSubmittedName(data.name.trim());
    reset();
  };

  return (
    <>
      {/* Dedicated Online Booking Section */}
      <section id="booking" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="hero-mesh overflow-hidden rounded-[2rem] border border-border p-7 shadow-lg sm:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="text-start lg:col-span-7">
                <h2 className="heading-section text-foreground">
                  آماده شروع مشاوره تخصصی رایگان هستید؟
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground">
                  در کمتر از یک دقیقه خدمت مورد نظر، پزشک، تاریخ شمسی و ساعت دلخواه خود را انتخاب
                  کنید. رزرو شما به‌صورت موقت در مرورگر ثبت شده و کد پیگیری دریافت خواهید کرد.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Button type="button" variant="hero" size="lg" onClick={onOpenBooking}>
                    <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                    شروع نوبت‌دهی آنلاین
                  </Button>
                  <Button type="button" variant="glass" size="lg" asChild>
                    <a href={CLINIC_INFO.phoneHref}>تماس مستقیم با پذیرش</a>
                  </Button>
                </div>

                {savedBookings.length > 0 && (
                  <div className="mt-6 rounded-2xl border border-border bg-card/85 p-4">
                    <p className="text-xs font-bold text-primary">
                      نوبت‌های اخیر ثبت‌شده در این مرورگر ({toPersianDigits(savedBookings.length)}):
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-muted-foreground">
                      {savedBookings.slice(0, 2).map((b) => (
                        <li key={b.trackingCode} className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-foreground">{b.trackingCode}</span>
                          <span>• {b.serviceName}</span>
                          <span>• {b.jalaliDateLabel} ساعت {toPersianDigits(b.time)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Quick Callback Request Form */}
              <div className="glass-panel rounded-3xl p-6 text-start lg:col-span-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <PhoneCall className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-foreground">درخواست تماس سریع</h3>
                    <p className="text-xs text-muted-foreground">مشاور پذیرش با شما تماس می‌گیرد</p>
                  </div>
                </div>

                {submittedName ? (
                  <div className="mt-5 rounded-2xl border border-success/30 bg-success/10 p-5 text-start">
                    <div className="flex items-center gap-2 text-success">
                      <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <p className="font-bold">تشکر از ثبت درخواست شما، {submittedName} عزیز</p>
                    </div>
                    <p className="mt-2 text-xs leading-7 text-muted-foreground">
                      شماره تماس شما در نسخه دمو دریافت شد. در نسخه واقعی، همکاران پذیرش در ساعات
                      کاری با شما تماس می‌گیرند.
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="mt-4"
                      onClick={() => setSubmittedName(null)}
                    >
                      ثبت شماره جدید
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4" noValidate>
                    <div className="space-y-1.5">
                      <Label htmlFor="callback-name">نام و نام خانوادگی</Label>
                      <Input
                        id="callback-name"
                        placeholder="مثلاً: سارا محمدی"
                        className="rounded-xl bg-background/80"
                        {...register("name")}
                      />
                      {errors.name && (
                        <p role="alert" className="text-xs text-destructive">
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="callback-phone">شماره موبایل</Label>
                      <Input
                        id="callback-phone"
                        type="tel"
                        dir="ltr"
                        placeholder="09123456789"
                        className="rounded-xl bg-background/80 text-end"
                        {...register("phone")}
                      />
                      {errors.phone && (
                        <p role="alert" className="text-xs text-destructive">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                    <Button type="submit" variant="default" className="w-full" disabled={isSubmitting}>
                      ثبت درخواست تماس
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Contact & Map Placeholder Section */}
      <section id="contact" className="section-blush py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <FadeUp className="space-y-5 text-start lg:col-span-5">
            <h2 className="heading-section text-foreground">ارتباط با کلینیک آرنیکا</h2>
            <p className="text-base leading-8 text-muted-foreground">
              پاسخ‌گوی سوالات شما درباره مشاوره، دسترسی و زمان‌بندی جلسات هستیم.
            </p>

            <div className="space-y-4 pt-2">
              <div className="clinic-card flex items-start gap-3.5 rounded-3xl p-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-foreground">نشانی کلینیک</h3>
                  <p className="mt-1 text-sm leading-7 text-muted-foreground">{CLINIC_INFO.address}</p>
                </div>
              </div>
              <div className="clinic-card flex items-start gap-3.5 rounded-3xl p-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-foreground">ساعت کاری</h3>
                  <p className="mt-1 text-sm leading-7 text-muted-foreground">{CLINIC_INFO.hours}</p>
                </div>
              </div>
              <div className="clinic-card flex items-start gap-3.5 rounded-3xl p-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-foreground">تلفن و ایمیل پذیرش (نمونه)</h3>
                  <p className="mt-1 text-sm leading-7 text-muted-foreground">
                    <a href={CLINIC_INFO.phoneHref} className="hover:text-primary" dir="ltr">
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                    {" • "}
                    <span className="inline-flex items-center gap-1" dir="ltr">
                      <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      {CLINIC_INFO.email}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Stylized Map Placeholder */}
          <FadeUp delay={0.1} className="lg:col-span-7">
            <div
              role="region"
              aria-label="جای‌گذار نقشه موقعیت کلینیک زیبایی آرنیکا"
              className="clinic-card relative flex min-h-[340px] h-full flex-col items-center justify-center overflow-hidden rounded-3xl bg-secondary/50 p-8 text-center"
            >
              {/* Subtle architectural street grid lines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-35"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, var(--color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)",
                  backgroundSize: "44px 44px",
                }}
              />
              <div className="glass-panel relative z-10 max-w-sm rounded-3xl p-6">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
                  <MapPin className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-bold text-foreground">
                  موقعیت کلینیک زیبایی آرنیکا (نقشه جای‌گذار)
                </h3>
                <p className="mt-2 text-xs leading-7 text-muted-foreground">
                  تهران، الهیه، خیابان فرشته — جای‌گذار نقشه برای اتصال به نقشه نشان، بلد یا گوگل‌مپ در
                  نسخه نهایی.
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}