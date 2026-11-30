import { Calendar, Check, Clock, UserRound } from "lucide-react";
import { CLINIC_DOCTORS } from "@/data/doctors";
import { CLINIC_SERVICES } from "@/data/services";
import { type BookingDay, toPersianDigits } from "@/lib/jalali";

export function StepSelectService({
  selectedId,
  onSelect,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {CLINIC_SERVICES.map((svc) => {
        const active = selectedId === svc.id;
        return (
          <button
            key={svc.id}
            type="button"
            onClick={() => onSelect(svc.id)}
            aria-pressed={active}
            className={`cursor-pointer rounded-2xl border p-4 text-start transition-all ${
              active
                ? "border-primary bg-secondary/70 shadow-sm ring-1 ring-primary"
                : "border-border bg-background hover:border-rose-soft/60"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-bold text-foreground">{svc.title}</span>
              {active && <Check className="h-4 w-4 text-primary" aria-hidden="true" />}
            </div>
            <p className="mt-1 text-xs leading-6 text-muted-foreground">{svc.duration}</p>
            <p className="mt-1 text-[11px] font-medium text-primary">{svc.priceHint}</p>
          </button>
        );
      })}
    </div>
  );
}

export function StepSelectDoctor({
  selectedId,
  onSelect,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const anyActive = selectedId === "any";
  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => onSelect("any")}
        aria-pressed={anyActive}
        className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-4 text-start transition-all ${
          anyActive
            ? "border-primary bg-secondary/70 ring-1 ring-primary"
            : "border-border bg-background hover:border-rose-soft/60"
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-primary">
            <UserRound className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <span className="block text-sm font-bold text-foreground">فرقی ندارد (اولین پزشک در دسترس)</span>
            <span className="block text-xs text-muted-foreground">سریع‌ترین زمان مشاوره متناسب با خدمت</span>
          </div>
        </div>
        {anyActive && <Check className="h-4 w-4 text-primary" aria-hidden="true" />}
      </button>

      {CLINIC_DOCTORS.map((doc) => {
        const active = selectedId === doc.id;
        return (
          <button
            key={doc.id}
            type="button"
            onClick={() => onSelect(doc.id)}
            aria-pressed={active}
            className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border p-3.5 text-start transition-all ${
              active
                ? "border-primary bg-secondary/70 ring-1 ring-primary"
                : "border-border bg-background hover:border-rose-soft/60"
            }`}
          >
            <div className="flex items-center gap-3">
              <img
                src={doc.image}
                alt={doc.alt}
                width={48}
                height={48}
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <span className="block text-sm font-bold text-foreground">{doc.name}</span>
                <span className="block text-xs text-muted-foreground">{doc.specialty}</span>
              </div>
            </div>
            {active && <Check className="h-4 w-4 text-primary" aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}

export function StepSelectDateTime({
  days,
  selectedDate,
  selectedTime,
  onSelectDate,
  onSelectTime,
}: {
  days: BookingDay[];
  selectedDate: string;
  selectedTime: string;
  onSelectDate: (isoDate: string) => void;
  onSelectTime: (time: string) => void;
}) {
  const activeDay = days.find((d) => d.isoDate === selectedDate);

  return (
    <div className="space-y-5">
      <div>
        <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-foreground">
          <Calendar className="h-4 w-4 text-primary" aria-hidden="true" />
          انتخاب تاریخ شمسی (۱۴ روز آینده — جمعه‌ها تعطیل)
        </p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
          {days.map((day) => {
            const selected = day.isoDate === selectedDate;
            return (
              <button
                key={day.isoDate}
                type="button"
                disabled={day.isFriday}
                onClick={() => onSelectDate(day.isoDate)}
                aria-pressed={selected}
                className={`rounded-2xl border px-2 py-2.5 text-center text-xs transition-all ${
                  day.isFriday
                    ? "cursor-not-allowed border-border/50 bg-muted/50 text-muted-foreground/50 line-through"
                    : selected
                      ? "cursor-pointer border-primary bg-primary text-primary-foreground shadow-xs"
                      : "cursor-pointer border-border bg-background text-foreground hover:border-primary/60"
                }`}
              >
                <span className="block text-[11px] opacity-85">{day.weekdayName}</span>
                <span className="mt-0.5 block text-sm font-bold">
                  {toPersianDigits(day.jalaliDay)} {day.monthName}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {activeDay && (
        <div>
          <p className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-foreground">
            <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
            ساعت‌های خالی برای {activeDay.fullLabel}
          </p>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {activeDay.slots.map((slot) => {
              const selected = selectedTime === slot.time;
              return (
                <button
                  key={slot.time}
                  type="button"
                  disabled={!slot.available}
                  onClick={() => onSelectTime(slot.time)}
                  aria-pressed={selected}
                  className={`rounded-xl border py-2.5 text-xs font-medium transition-all ${
                    !slot.available
                      ? "cursor-not-allowed border-border/40 bg-muted/60 text-muted-foreground/50 line-through"
                      : selected
                        ? "cursor-pointer border-primary bg-primary text-primary-foreground"
                        : "cursor-pointer border-border bg-background text-foreground hover:border-primary"
                  }`}
                >
                  {slot.available ? slot.label : `${slot.label} (پر)`}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}