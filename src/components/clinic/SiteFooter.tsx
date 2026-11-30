import { useState } from "react";
import { Instagram, MessageCircle, Send, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CLINIC_INFO, NAV_LINKS } from "@/data/clinic";

export function SiteFooter() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="border-t border-border bg-card pb-24 pt-14 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & Demo Disclaimer */}
          <div className="text-start md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-secondary text-primary">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-lg font-extrabold text-foreground">{CLINIC_INFO.name}</span>
            </div>
            <p className="mt-4 text-sm leading-8 text-muted-foreground">{CLINIC_INFO.demoNotice}</p>
            <p className="mt-3 rounded-2xl bg-secondary/60 px-4 py-2.5 text-xs font-medium text-foreground">
              پروژه نمونه (دمو) — مطالب این صفحه صرفاً جنبه آموزشی و معرفی دارد و جایگزین مشاوره پزشکی
              حضوری نیست.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-start md:col-span-3">
            <h2 className="text-sm font-bold text-foreground">دسترسی سریع</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-primary">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Legal */}
          <div className="text-start md:col-span-4">
            <h2 className="text-sm font-bold text-foreground">شبکه‌های اجتماعی و قوانین</h2>
            <div className="mt-4 flex items-center gap-2.5">
              <a
                href="#contact"
                aria-label="اینستاگرام کلینیک آرنیکا (نمونه)"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                aria-label="واتساپ کلینیک آرنیکا (نمونه)"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="تلگرام کلینیک آرنیکا (نمونه)"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-5">
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="cursor-pointer text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                سیاست حریم خصوصی و استفاده از داده‌ها
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>© ۱۴۰۵ کلینیک زیبایی آرنیکا — پروژه نمونه (دمو).</p>
          <p>تمامی داده‌ها، پزشکان، تعرفه‌ها و نظرات فرضی هستند.</p>
        </div>
      </div>

      <Dialog open={privacyOpen} onOpenChange={setPrivacyOpen}>
        <DialogContent className="rounded-3xl bg-card p-6 sm:max-w-lg">
          <DialogHeader className="text-start">
            <DialogTitle className="text-lg font-bold text-foreground">
              حریم خصوصی کلینیک زیبایی آرنیکا (نسخه دمو)
            </DialogTitle>
            <DialogDescription className="mt-3 text-sm leading-8 text-muted-foreground">
              در این نسخه نمونه، اطلاعات وارد شده در فرم نوبت‌دهی صرفاً جهت نمایش تجربه کاربری به‌صورت
              موقت در حافظه مرورگر شما (localStorage) نگهداری می‌شود و به هیچ سرویس ثالثی ارسال
              نمی‌گردد. با پاک کردن حافظه مرورگر، تمام اطلاعات ذخیره شده حذف می‌شوند.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </footer>
  );
}