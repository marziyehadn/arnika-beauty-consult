import { useState } from "react";
import {
  ArrowLeft,
  Clock,
  Droplets,
  HeartPulse,
  Info,
  Sparkles,
  Sun,
  Syringe,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CLINIC_SERVICES, type ClinicService, type ServiceIconKey } from "@/data/services";
import { FadeUp, StaggerGrid, StaggerItem } from "./MotionPrimitives";

const ICON_MAP: Record<ServiceIconKey, typeof Sparkles> = {
  sparkles: Sparkles,
  droplets: Droplets,
  zap: Zap,
  syringe: Syringe,
  sun: Sun,
  heartPulse: HeartPulse,
};

interface ServicesSectionProps {
  onBookService: (serviceId: string) => void;
}

export function ServicesSection({ onBookService }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<ClinicService | null>(null);

  return (
    <section id="services" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp className="max-w-2xl text-start">
          <h2 className="heading-section text-foreground">خدمات تخصصی کلینیک آرنیکا</h2>
          <p className="mt-4 text-base leading-8 text-muted-foreground">
            تمامی خدمات پس از ارزیابی نوع پوست و مشاوره با پزشک انتخاب می‌شوند تا برنامه‌ای ایمن،
            متعادل و متناسب با شرایط شما تدوین شود.
          </p>
        </FadeUp>

        {/* Bento Grid */}
        <StaggerGrid className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-6">
          {CLINIC_SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.icon];
            const bentoSpans = [
              "md:col-span-3",
              "md:col-span-3",
              "md:col-span-2",
              "md:col-span-4",
              "md:col-span-4",
              "md:col-span-2",
            ] as const;
            const spanClass = bentoSpans[idx] ?? "md:col-span-3";
            return (
              <StaggerItem key={service.id} className={spanClass}>
                <article
                  className={`clinic-card group flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7 ${
                    service.featured ? "bg-gradient-to-bl from-card via-card to-secondary/45" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                        <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        {service.duration}
                      </span>
                    </div>

                    <h3 className="heading-card mt-5 text-foreground">{service.title}</h3>
                    <p className="mt-3 text-sm leading-8 text-muted-foreground">{service.shortDesc}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                    <span className="text-xs font-medium text-muted-foreground">{service.priceHint}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/80 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      اطلاعات بیشتر
                      <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>

      {/* Service Detail Modal */}
      <Dialog open={selectedService !== null} onOpenChange={(open) => !open && setSelectedService(null)}>
        <DialogContent className="max-h-[88vh] overflow-y-auto rounded-3xl border-border bg-card p-6 sm:max-w-xl sm:p-8">
          {selectedService && (
            <div className="text-start">
              <DialogHeader className="text-start">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs">
                    مدت جلسه: {selectedService.duration}
                  </Badge>
                  <Badge variant="outline" className="rounded-full px-3 py-1 text-xs">
                    {selectedService.priceHint}
                  </Badge>
                </div>
                <DialogTitle className="mt-3 text-xl font-extrabold text-foreground sm:text-2xl">
                  {selectedService.title}
                </DialogTitle>
                <DialogDescription className="mt-2 text-sm leading-8 text-muted-foreground">
                  {selectedService.overview}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-6 space-y-5">
                <div className="rounded-2xl bg-secondary/50 p-4">
                  <h4 className="text-sm font-bold text-foreground">آمادگی پیش از جلسه</h4>
                  <ul className="mt-2.5 list-disc space-y-1.5 ps-5 text-sm leading-7 text-muted-foreground">
                    {selectedService.preparation.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-muted/60 p-4">
                  <h4 className="text-sm font-bold text-foreground">مراقبت‌های پس از جلسه</h4>
                  <ul className="mt-2.5 list-disc space-y-1.5 ps-5 text-sm leading-7 text-muted-foreground">
                    {selectedService.aftercare.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <p className="flex items-start gap-2 rounded-2xl border border-border bg-background/70 p-3.5 text-xs leading-7 text-muted-foreground">
                  <Info className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{selectedService.disclaimer}</span>
                </p>
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <Button type="button" variant="outline" onClick={() => setSelectedService(null)}>
                  بستن
                </Button>
                <Button
                  type="button"
                  variant="hero"
                  onClick={() => {
                    const id = selectedService.id;
                    setSelectedService(null);
                    onBookService(id);
                  }}
                >
                  رزرو مشاوره این خدمت
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}