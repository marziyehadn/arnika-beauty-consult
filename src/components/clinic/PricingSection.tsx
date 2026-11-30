import { Check, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PRICING_PACKAGES } from "@/data/clinic";
import { FadeUp, StaggerGrid, StaggerItem } from "./MotionPrimitives";

interface PricingSectionProps {
  onSelectPackage: (serviceId: string) => void;
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  return (
    <section id="pricing" className="section-blush py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp className="max-w-2xl text-start">
          <h2 className="heading-section text-foreground">پکیج‌ها و تعرفه‌های نمونه</h2>
          <p className="mt-4 text-base leading-8 text-muted-foreground">
            هزینه نهایی هر برنامه پس از معاینه رایگان و بررسی دقیق نیاز پوستی شما مشخص می‌شود.
            مبالغ زیر صرفاً نمونه نمایشی هستند.
          </p>
        </FadeUp>

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_PACKAGES.map((pkg) => (
            <StaggerItem key={pkg.id}>
              <article
                className={`relative flex h-full flex-col justify-between rounded-3xl p-7 text-start transition-all duration-300 ${
                  pkg.popular
                    ? "border-2 border-primary bg-card shadow-xl lg:-translate-y-2"
                    : "clinic-card"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="heading-card text-foreground">{pkg.name}</h3>
                    {pkg.popular && (
                      <Badge className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-gold-foreground hover:bg-gold">
                        <Sparkles className="me-1 h-3 w-3" aria-hidden="true" />
                        محبوب‌ترین
                      </Badge>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{pkg.subtitle}</p>

                  <div className="mt-6 border-y border-border/70 py-5">
                    <p className="text-2xl font-extrabold text-primary sm:text-3xl">{pkg.price}</p>
                    <span className="text-xs text-muted-foreground">تعرفه تقریبی نمونه</span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm leading-7 text-foreground">
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  type="button"
                  variant={pkg.popular ? "hero" : "outline"}
                  size="lg"
                  className="mt-8 w-full"
                  onClick={() => onSelectPackage(pkg.serviceId)}
                >
                  رزرو مشاوره این پکیج
                </Button>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}