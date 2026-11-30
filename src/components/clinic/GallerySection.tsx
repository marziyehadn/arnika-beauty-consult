import { useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { GALLERY_ITEMS } from "@/data/clinic";
import { FadeUp, SmartImage, StaggerGrid, StaggerItem } from "./MotionPrimitives";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : undefined;

  const showPrev = () =>
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
    );
  const showNext = () =>
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));

  return (
    <section aria-label="گالری محیط کلینیک" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp className="max-w-2xl text-start">
          <h2 className="heading-section text-foreground">گالری محیط کلینیک آرنیکا</h2>
          <p className="mt-4 text-base leading-8 text-muted-foreground">
            فضایی روشن، آرام و مطابق با استانداردهای بهداشتی؛ برای مشاهده تصویر بزرگ‌تر روی هر عکس
            کلیک کنید.
          </p>
        </FadeUp>

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY_ITEMS.map((item, idx) => (
            <StaggerItem key={item.id}>
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`بزرگ‌نمایی تصویر: ${item.title}`}
                className="clinic-card group relative block w-full cursor-pointer overflow-hidden rounded-3xl text-start focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                <SmartImage
                  src={item.src}
                  alt={item.alt}
                  width={1024}
                  height={768}
                  wrapperClassName="aspect-[4/3] w-full"
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                <div className="flex items-center justify-between gap-2 p-4">
                  <span className="text-sm font-bold text-foreground">{item.title}</span>
                  <Expand className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                </div>
              </button>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>

      {/* Lightbox Modal */}
      <Dialog open={activeIndex !== null} onOpenChange={(open) => !open && setActiveIndex(null)}>
        <DialogContent className="overflow-hidden rounded-3xl border-border bg-card p-3 sm:max-w-3xl sm:p-5">
          {activeItem && (
            <div className="text-start">
              <div className="overflow-hidden rounded-2xl bg-secondary">
                <img
                  src={activeItem.src}
                  alt={activeItem.alt}
                  width={1024}
                  height={768}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 px-1">
                <div>
                  <DialogTitle className="text-base font-bold text-foreground sm:text-lg">
                    {activeItem.title}
                  </DialogTitle>
                  <DialogDescription className="mt-1 text-xs leading-7 text-muted-foreground sm:text-sm">
                    {activeItem.caption}
                  </DialogDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={showPrev}
                    aria-label="تصویر قبلی"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={showNext}
                    aria-label="تصویر بعدی"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}