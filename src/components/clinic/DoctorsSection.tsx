import { CalendarCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CLINIC_DOCTORS } from "@/data/doctors";
import { FadeUp, SmartImage, StaggerGrid, StaggerItem } from "./MotionPrimitives";

interface DoctorsSectionProps {
  onBookDoctor: (doctorId: string) => void;
}

export function DoctorsSection({ onBookDoctor }: DoctorsSectionProps) {
  return (
    <section id="doctors" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp className="max-w-2xl text-start">
          <h2 className="heading-section text-foreground">تیم پزشکان کلینیک آرنیکا</h2>
          <p className="mt-4 text-base leading-8 text-muted-foreground">
            پروفایل‌های زیر به‌عنوان پزشکان نمونه (فرضی) برای نمایش ساختار معرفی تیم پزشکی طراحی
            شده‌اند. می‌توانید مستقیم با هر پزشک نوبت مشاوره رزرو کنید.
          </p>
        </FadeUp>

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CLINIC_DOCTORS.map((doc) => (
            <StaggerItem key={doc.id}>
              <article className="clinic-card flex h-full flex-col overflow-hidden rounded-3xl">
                <div className="relative">
                  <SmartImage
                    src={doc.image}
                    alt={doc.alt}
                    width={768}
                    height={960}
                    wrapperClassName="aspect-[4/4.5] w-full"
                  />
                  <Badge
                    variant="secondary"
                    className="glass-panel absolute top-4 start-4 rounded-full border-0 px-3 py-1 text-xs font-medium text-foreground"
                  >
                    {doc.experience}
                  </Badge>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 text-start">
                  <div>
                    <h3 className="heading-card text-foreground">{doc.name}</h3>
                    <p className="mt-1 text-sm font-medium text-primary">{doc.specialty}</p>
                    <p className="mt-3 text-sm leading-8 text-muted-foreground">{doc.bio}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {doc.services.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-secondary/75 px-3 py-1 text-xs text-secondary-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-border/70 pt-4">
                    <p className="mb-3 text-[11px] text-muted-foreground">{doc.licenseNote}</p>
                    <Button
                      type="button"
                      variant="soft"
                      className="w-full"
                      onClick={() => onBookDoctor(doc.id)}
                    >
                      <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                      رزرو با این پزشک
                    </Button>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}