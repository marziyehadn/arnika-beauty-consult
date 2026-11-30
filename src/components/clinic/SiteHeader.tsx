import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { Menu, Moon, Phone, Sparkles, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CLINIC_INFO, NAV_LINKS } from "@/data/clinic";

interface SiteHeaderProps {
  onOpenBooking: () => void;
}

export function SiteHeader({ onOpenBooking }: SiteHeaderProps) {
  const [isDark, setIsDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("arnika-theme", next ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  };

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-xs font-medium sm:text-sm">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
          <span>{CLINIC_INFO.announcement}</span>
        </div>
      </div>

      {/* Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "glass-panel border-b border-border/80 py-2.5"
            : "border-b border-transparent bg-background/80 py-3.5 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <a
            href="#top"
            className="group flex items-center gap-2.5 text-start focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="صفحه اصلی کلینیک زیبایی آرنیکا"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-secondary text-primary transition-transform duration-300 group-hover:scale-105">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <span className="block text-base font-extrabold text-foreground sm:text-lg">
                کلینیک آرنیکا
              </span>
              <span className="block text-xs text-muted-foreground">پوست، مو و زیبایی</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="منوی اصلی" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={CLINIC_INFO.phoneHref}
              className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary/70 md:inline-flex"
              aria-label={`تماس با کلینیک به شماره ${CLINIC_INFO.phoneDisplay}`}
            >
              <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
              <span dir="ltr">{CLINIC_INFO.phoneDisplay}</span>
            </a>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={isDark ? "تغییر به حالت روشن" : "تغییر به حالت تاریک"}
              className="rounded-full"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>

            <Button type="button" variant="hero" size="default" onClick={onOpenBooking} className="hidden sm:inline-flex">
              رزرو نوبت
            </Button>

            {/* Mobile Sheet Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="lg:hidden"
                  aria-label="باز کردن منوی موبایل"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="flex flex-col justify-between bg-background p-6">
                <div>
                  <SheetHeader className="text-start">
                    <SheetTitle className="text-lg font-extrabold text-foreground">
                      {CLINIC_INFO.name}
                    </SheetTitle>
                  </SheetHeader>
                  <nav aria-label="منوی موبایل" className="mt-8 flex flex-col gap-2">
                    {NAV_LINKS.map((item) => (
                      <SheetClose asChild key={item.href}>
                        <a
                          href={item.href}
                          className="rounded-2xl px-4 py-3 text-base font-medium text-foreground transition-colors hover:bg-secondary"
                        >
                          {item.label}
                        </a>
                      </SheetClose>
                    ))}
                  </nav>
                </div>
                <div className="space-y-3 border-t border-border pt-5">
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="flex items-center justify-center gap-2 rounded-full border border-border bg-card py-2.5 text-sm font-medium text-foreground"
                  >
                    <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span dir="ltr">{CLINIC_INFO.phoneDisplay}</span>
                  </a>
                  <SheetClose asChild>
                    <Button type="button" variant="hero" size="lg" className="w-full" onClick={onOpenBooking}>
                      رزرو مشاوره رایگان
                    </Button>
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Scroll Progress Bar */}
        {!reduced && (
          <motion.div
            style={{ scaleX: scrollYProgress, transformOrigin: "100% 50%" }}
            className="absolute inset-x-0 bottom-0 h-[2.5px] bg-gradient-to-l from-primary via-rose-soft to-gold"
            aria-hidden="true"
          />
        )}
      </header>
    </>
  );
}