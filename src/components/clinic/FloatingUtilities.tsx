import { useEffect, useState } from "react";
import { ArrowUp, CalendarCheck, Cookie, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CLINIC_INFO } from "@/data/clinic";

interface FloatingUtilitiesProps {
  onOpenBooking: () => void;
}

export function FloatingUtilities({ onOpenBooking }: FloatingUtilitiesProps) {
  const [showTop, setShowTop] = useState(false);
  const [cookieDismissed, setCookieDismissed] = useState(true);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    try {
      setCookieDismissed(localStorage.getItem("arnika-cookie-consent") === "accepted");
    } catch {
      setCookieDismissed(false);
    }
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const acceptCookies = () => {
    setCookieDismissed(true);
    try {
      localStorage.setItem("arnika-cookie-consent", "accepted");
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <>
      {/* Floating WhatsApp + Scroll to Top (bottom-start = bottom-right in RTL) */}
      <div className="fixed bottom-20 start-4 z-30 flex flex-col gap-2.5 md:bottom-6 md:start-6">
        {showTop && (
          <Button
            type="button"
            variant="glass"
            size="icon"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="بازگشت به بالای صفحه"
            className="h-11 w-11 rounded-full"
          >
            <ArrowUp className="h-4 w-4" />
          </Button>
        )}

        <a
          href={CLINIC_INFO.whatsappHref}
          target="_blank"
          rel="noreferrer"
          aria-label="گفت‌وگو در واتساپ کلینیک آرنیکا"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-success text-success-foreground shadow-lg transition-transform duration-200 hover:scale-105 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>

      {/* Cookie Consent Banner */}
      {!cookieDismissed && (
        <aside
          aria-label="اطلاعیه کوکی‌ها"
          className="glass-panel fixed bottom-20 inset-x-4 z-30 mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-3 rounded-3xl px-5 py-3.5 md:bottom-6"
        >
          <div className="flex items-center gap-2.5 text-start text-xs leading-6 text-foreground sm:text-sm">
            <Cookie className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>
              برای ذخیره موقت نوبت‌ها و تنظیمات ظاهری (حالت تاریک/روشن) از حافظه مرورگر استفاده
              می‌شود.
            </span>
          </div>
          <Button type="button" variant="hero" size="sm" onClick={acceptCookies}>
            متوجه شدم
          </Button>
        </aside>
      )}

      {/* Mobile Sticky Bottom Quick Bar */}
      <div className="glass-panel fixed inset-x-0 bottom-0 z-30 flex items-center gap-2.5 border-t border-border px-4 py-2.5 md:hidden">
        <Button type="button" variant="outline" className="flex-1" asChild>
          <a href={CLINIC_INFO.phoneHref}>
            <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
            تماس سریع
          </a>
        </Button>
        <Button type="button" variant="hero" className="flex-1" onClick={onOpenBooking}>
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          رزرو نوبت
        </Button>
      </div>
    </>
  );
}