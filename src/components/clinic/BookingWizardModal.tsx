import { useEffect, useMemo, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarPlus, CheckCircle2, ChevronRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { CLINIC_DOCTORS } from "@/data/doctors";
import { CLINIC_SERVICES } from "@/data/services";
import {
  bookingStep4Schema,
  buildBookingIcs,
  getNext14Days,
  normalizeDigits,
  type SavedBooking,
  toPersianDigits,
} from "@/lib/jalali";
import { StepSelectDateTime, StepSelectDoctor, StepSelectService } from "./BookingWizardSteps";

interface BookingWizardModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialServiceId?: string;
  initialDoctorId?: string;
  onBookingCreated: (booking: SavedBooking) => void;
}

const STEP_TITLES = [
  "انتخاب خدمت",
  "انتخاب پزشک",
  "تاریخ و ساعت شمسی",
  "مشخصات مراجع",
  "تایید نهایی رزرو",
] as const;

interface Step4FormValues {
  fullName: string;
  phone: string;
  notes?: string | undefined;
  acceptTerms: boolean;
}

export function BookingWizardModal({
  open,
  onOpenChange,
  initialServiceId,
  initialDoctorId,
  onBookingCreated,
}: BookingWizardModalProps) {
  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState(initialServiceId ?? CLINIC_SERVICES[0]?.id ?? "botox");
  const [doctorId, setDoctorId] = useState(initialDoctorId ?? "any");
  const days = useMemo(() => getNext14Days(), []);
  const firstOpenDay = useMemo(() => days.find((d) => !d.isFriday)?.isoDate ?? "", [days]);
  const [selectedDate, setSelectedDate] = useState(firstOpenDay);
  const [selectedTime, setSelectedTime] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<SavedBooking | null>(null);

  const {
    register,
    control,
    trigger,
    getValues,
    reset: resetForm,
    formState: { errors },
  } = useForm<Step4FormValues>({
    resolver: zodResolver(bookingStep4Schema),
    defaultValues: { fullName: "", phone: "", notes: "", acceptTerms: false },
  });

  useEffect(() => {
    if (!open) return;
    setConfirmed(null);
    setApiError(null);
    setStep(1);
    if (initialServiceId) setServiceId(initialServiceId);
    if (initialDoctorId) setDoctorId(initialDoctorId);
    else setDoctorId("any");
    setSelectedDate(firstOpenDay);
    setSelectedTime("");
  }, [open, initialServiceId, initialDoctorId, firstOpenDay]);

  const selectedService = CLINIC_SERVICES.find((s) => s.id === serviceId);
  const selectedDoctor = CLINIC_DOCTORS.find((d) => d.id === doctorId);
  const activeDay = days.find((d) => d.isoDate === selectedDate);

  const handleNext = async () => {
    setApiError(null);
    if (step === 3 && (!selectedDate || !selectedTime)) {
      setApiError("لطفاً تاریخ و یک ساعت خالی را انتخاب کنید.");
      return;
    }
    if (step === 4) {
      const valid = await trigger();
      if (!valid) return;
    }
    setStep((s) => Math.min(5, s + 1));
  };

  const handleConfirm = async () => {
    if (!selectedService || !activeDay) return;
    const vals = getValues();
    setSubmitting(true);
    setApiError(null);

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: selectedService.id,
          serviceName: selectedService.title,
          doctorId,
          doctorName: selectedDoctor?.name ?? "فرقی ندارد (اولین پزشک در دسترس)",
          isoDate: activeDay.isoDate,
          jalaliDateLabel: activeDay.fullLabel,
          time: selectedTime,
          fullName: vals.fullName.trim(),
          phone: normalizeDigits(vals.phone),
          notes: vals.notes?.trim() || undefined,
          acceptTerms: true,
        }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string; booking?: SavedBooking };
      if (!res.ok || !data.ok || !data.booking) {
        setApiError(data.error ?? "خطایی در ثبت نوبت رخ داد. دوباره تلاش کنید.");
        return;
      }
      setConfirmed(data.booking);
      onBookingCreated(data.booking);
      toast.success(`نوبت نمونه با کد ${data.booking.trackingCode} ثبت شد.`);
      resetForm();
    } catch {
      setApiError("ارتباط با سرور برقرار نشد. لطفاً دوباره امتحان کنید.");
    } finally {
      setSubmitting(false);
    }
  };

  const downloadCalendar = () => {
    if (!confirmed) return;
    const ics = buildBookingIcs(confirmed);
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `arnika-${confirmed.trackingCode}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const progressValue = confirmed ? 100 : (step / 5) * 100;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl border-border bg-card p-5 sm:max-w-2xl sm:p-7">
        <DialogHeader className="text-start">
          <DialogTitle className="text-lg font-extrabold text-foreground sm:text-xl">
            {confirmed
              ? "نوبت مشاوره شما با موفقیت ثبت شد"
              : `رزرو نوبت آنلاین — مرحله ${toPersianDigits(step)} از ۵: ${STEP_TITLES[step - 1] ?? ""}`}
          </DialogTitle>
          <DialogDescription className="text-xs leading-6 text-muted-foreground">
            {confirmed
              ? "این رزرو در نسخه دمو به‌صورت موقت در مرورگر شما ذخیره شده است."
              : "مشاوره اولیه رایگان است و اطلاعات شما صرفاً جهت هماهنگی نوبت ثبت می‌شود."}
          </DialogDescription>
        </DialogHeader>

        <Progress value={progressValue} className="mt-2 h-2 bg-secondary" aria-label="پیشرفت مراحل رزرو" />

        {confirmed ? (
          <div className="mt-4 space-y-5 rounded-3xl border border-success/30 bg-success/10 p-6 text-start">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-9 w-9 shrink-0 text-success" aria-hidden="true" />
              <div>
                <p className="text-base font-extrabold text-foreground">کد پیگیری: {confirmed.trackingCode}</p>
                <p className="text-xs text-muted-foreground">لطفاً این کد را برای مراجعه نگهداری کنید.</p>
              </div>
            </div>
            <dl className="grid grid-cols-1 gap-2.5 rounded-2xl bg-card/90 p-4 text-xs sm:grid-cols-2">
              <div><dt className="text-muted-foreground">خدمت</dt><dd className="font-bold text-foreground">{confirmed.serviceName}</dd></div>
              <div><dt className="text-muted-foreground">پزشک</dt><dd className="font-bold text-foreground">{confirmed.doctorName}</dd></div>
              <div><dt className="text-muted-foreground">تاریخ شمسی</dt><dd className="font-bold text-foreground">{confirmed.jalaliDateLabel}</dd></div>
              <div><dt className="text-muted-foreground">ساعت مراجعه</dt><dd className="font-bold text-foreground">{toPersianDigits(confirmed.time)}</dd></div>
            </dl>
            <div className="flex flex-wrap gap-3">
              <Button type="button" variant="gold" onClick={downloadCalendar}>
                <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                افزودن به تقویم
              </Button>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                بستن پنجره
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-5">
            {step === 1 && <StepSelectService selectedId={serviceId} onSelect={setServiceId} />}
            {step === 2 && <StepSelectDoctor selectedId={doctorId} onSelect={setDoctorId} />}
            {step === 3 && (
              <StepSelectDateTime
                days={days}
                selectedDate={selectedDate}
                selectedTime={selectedTime}
                onSelectDate={(iso) => {
                  setSelectedDate(iso);
                  setSelectedTime("");
                }}
                onSelectTime={setSelectedTime}
              />
            )}
            {step === 4 && (
              <div className="space-y-4 text-start">
                <div className="space-y-1.5">
                  <Label htmlFor="booking-name">نام و نام خانوادگی *</Label>
                  <Input id="booking-name" placeholder="مثلاً: نام و نام خانوادگی" className="rounded-xl" {...register("fullName")} />
                  {errors.fullName && <p role="alert" className="text-xs text-destructive">{errors.fullName.message}</p>}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="booking-phone">شماره موبایل *</Label>
                  <Input id="booking-phone" type="tel" dir="ltr" placeholder="00000000000" className="rounded-xl text-end" {...register("phone")} />
                  {errors.phone && <p role="alert" className="text-xs text-destructive">{errors.phone.message}</p>}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="booking-notes">توضیحات یا سوال اختیاری</Label>
                  <Textarea id="booking-notes" rows={3} placeholder="در صورت وجود سابقه حساسیت یا سوال خاص بنویسید..." className="rounded-xl" {...register("notes")} />
                </div>
                <div className="flex items-start gap-2.5 rounded-2xl bg-secondary/45 p-3.5">
                  <Controller
                    control={control}
                    name="acceptTerms"
                    render={({ field }) => (
                      <Checkbox
                        id="booking-terms"
                        checked={field.value}
                        onCheckedChange={(v) => field.onChange(v === true)}
                        className="mt-0.5"
                      />
                    )}
                  />
                  <Label htmlFor="booking-terms" className="cursor-pointer text-xs leading-6 text-foreground">
                    می‌پذیرم این رزرو در نسخه دمو شبیه‌سازی شده و مشاوره نهایی صرفاً توسط پزشک در کلینیک انجام می‌شود.
                  </Label>
                </div>
                {errors.acceptTerms && <p role="alert" className="text-xs text-destructive">{errors.acceptTerms.message}</p>}
              </div>
            )}
            {step === 5 && (
              <div className="space-y-3 rounded-2xl border border-border bg-secondary/40 p-5 text-start text-sm">
                <p className="font-bold text-foreground">خلاصه اطلاعات نوبت شما:</p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <p><span className="text-muted-foreground">خدمت: </span><strong>{selectedService?.title}</strong></p>
                  <p><span className="text-muted-foreground">پزشک: </span><strong>{selectedDoctor?.name ?? "فرقی ندارد"}</strong></p>
                  <p><span className="text-muted-foreground">تاریخ: </span><strong>{activeDay?.fullLabel}</strong></p>
                  <p><span className="text-muted-foreground">ساعت: </span><strong>{toPersianDigits(selectedTime)}</strong></p>
                  <p><span className="text-muted-foreground">نام مراجع: </span><strong>{getValues("fullName")}</strong></p>
                  <p><span className="text-muted-foreground">شماره تماس: </span><strong dir="ltr">{toPersianDigits(normalizeDigits(getValues("phone")))}</strong></p>
                </div>
              </div>
            )}

            {apiError && (
              <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-2.5 text-xs font-medium text-destructive">
                {apiError}
              </p>
            )}

            <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
              <Button type="button" variant="outline" disabled={step === 1 || submitting} onClick={() => setStep((s) => Math.max(1, s - 1))}>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
                مرحله قبل
              </Button>
              {step < 5 ? (
                <Button type="button" variant="hero" onClick={handleNext}>
                  مرحله بعد
                </Button>
              ) : (
                <Button type="button" variant="hero" disabled={submitting} onClick={handleConfirm}>
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  تایید و ثبت نوبت
                </Button>
              )}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}