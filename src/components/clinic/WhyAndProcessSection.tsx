import { Award, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import { PROCESS_STEPS, WHY_ARNIKA } from "@/data/clinic";
import { FadeUp, StaggerGrid, StaggerItem } from "./MotionPrimitives";

const WHY_ICONS = [Sparkles, ShieldCheck, HeartHandshake, Award] as const;

export function WhyAndProcessSection() {
  return (
    <>
      {/* Why Arnika */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="max-w-2xl text-start">
            <h2 className="heading-section text-foreground">چرا کلینیک زیبایی آرنیکا؟</h2>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              استاندارد پزشکی، شفافیت در مشاوره و احترام به زیبایی طبیعی چهره چهار اصل بنیادین ما در
              همراهی با مراجعین هستند.
            </p>
          </FadeUp>

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_ARNIKA.map((item, idx) => {
              const Icon = WHY_ICONS[idx] ?? Sparkles;
              return (
                <StaggerItem key={item.id}>
                  <div className="clinic-card h-full rounded-3xl p-6 text-start">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="heading-card mt-5 text-foreground">{item.title}</h3>
                    <p className="mt-3 text-sm leading-8 text-muted-foreground">{item.description}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 3-Step Process Timeline */}
      <section className="section-blush py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="max-w-2xl text-start">
            <h2 className="heading-section text-foreground">روند همراهی در آرنیکا</h2>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              از لحظه ثبت مشاوره رایگان تا پیگیری پس از جلسه، مسیر درمانی شما شفاف و بدون ابهام طراحی
              شده است.
            </p>
          </FadeUp>

          <StaggerGrid className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROCESS_STEPS.map((step) => (
              <StaggerItem key={step.step}>
                <div className="glass-panel relative h-full rounded-3xl p-7 text-start">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-base font-extrabold text-primary-foreground shadow-sm">
                    {step.step}
                  </span>
                  <h3 className="heading-card mt-5 text-foreground">{step.title}</h3>
                  <p className="mt-3 text-sm leading-8 text-muted-foreground">{step.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}