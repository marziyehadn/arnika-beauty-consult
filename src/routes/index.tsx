import { Suspense, lazy, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CLINIC_INFO } from "@/data/clinic";
import { type SavedBooking } from "@/lib/jalali";
import { SiteHeader } from "@/components/clinic/SiteHeader";
import { HeroSection } from "@/components/clinic/HeroSection";
import { TrustBar } from "@/components/clinic/TrustBar";
import { ServicesSection } from "@/components/clinic/ServicesSection";
import { BeforeAfterSection } from "@/components/clinic/BeforeAfterSection";
import { WhyAndProcessSection } from "@/components/clinic/WhyAndProcessSection";
import { DoctorsSection } from "@/components/clinic/DoctorsSection";
import { GallerySection } from "@/components/clinic/GallerySection";
import { PricingSection } from "@/components/clinic/PricingSection";
import { TestimonialsSection } from "@/components/clinic/TestimonialsSection";
import { FaqAndBlogSection } from "@/components/clinic/FaqAndBlogSection";
import { BookingCtaAndContactSection } from "@/components/clinic/BookingCtaAndContactSection";
import { SiteFooter } from "@/components/clinic/SiteFooter";
import { FloatingUtilities } from "@/components/clinic/FloatingUtilities";
import { BookingWizardModal } from "@/components/clinic/BookingWizardModal";

const ChatWidget = lazy(() =>
  import("@/components/clinic/ChatWidget").then((m) => ({ default: m.ChatWidget })),
);

const BOOKINGS_STORAGE_KEY = "arnika-demo-bookings";

const CLINIC_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: CLINIC_INFO.name,
  description:
    "کلینیک زیبایی آرنیکا؛ خدمات تخصصی پوست، مو، لیزر و جوان‌سازی با نوبت‌دهی مشاوره آنلاین رایگان (پروژه نمونه).",
  telephone: "+98-21-22654321",
  address: {
    "@type": "PostalAddress",
    streetAddress: "الهیه، خیابان فرشته، نبش کوچه مریم، پلاک ۲۴",
    addressLocality: "تهران",
    addressCountry: "IR",
  },
  openingHours: "Sa-Th 10:00-20:00",
  medicalSpecialty: "Dermatology",
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "کلینیک زیبایی آرنیکا | نوبت‌دهی آنلاین مشاوره پوست، مو و لیزر" },
      {
        name: "description",
        content:
          "مشاوره اولیه رایگان و نوبت‌دهی آنلاین با تقویم شمسی در کلینیک زیبایی آرنیکا؛ خدمات بوتاکس، فیلر، لیزر، مزوتراپی، فیشیال و پی‌آر‌پی (پروژه نمونه).",
      },
      { property: "og:title", content: "کلینیک زیبایی آرنیکا | مشاوره و نوبت‌دهی آنلاین" },
      {
        property: "og:description",
        content:
          "زیبایی طبیعی با تکیه بر دانش پزشکی و محیطی آرام. همین حالا نوبت مشاوره اولیه رایگان رزرو کنید.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(CLINIC_JSON_LD),
      },
    ],
  }),
  component: ArnikaLandingPage,
});

function ArnikaLandingPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [preselectedDoctor, setPreselectedDoctor] = useState<string | undefined>(undefined);
  const [savedBookings, setSavedBookings] = useState<SavedBooking[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          setSavedBookings(parsed as SavedBooking[]);
        }
      }
    } catch {
      // Ignore corrupted browser storage
    }
  }, []);

  const openBooking = (opts?: { serviceId?: string; doctorId?: string }) => {
    setPreselectedService(opts?.serviceId);
    setPreselectedDoctor(opts?.doctorId);
    setBookingOpen(true);
  };

  const handleBookingCreated = (booking: SavedBooking) => {
    setSavedBookings((prev) => {
      const next = [booking, ...prev].slice(0, 10);
      try {
        localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader onOpenBooking={() => openBooking()} />

      <main>
        <HeroSection onOpenBooking={() => openBooking()} />
        <TrustBar />
        <ServicesSection onBookService={(serviceId) => openBooking({ serviceId })} />
        <BeforeAfterSection />
        <WhyAndProcessSection />
        <DoctorsSection onBookDoctor={(doctorId) => openBooking({ doctorId })} />
        <GallerySection />
        <PricingSection onSelectPackage={(serviceId) => openBooking({ serviceId })} />
        <TestimonialsSection />
        <FaqAndBlogSection />
        <BookingCtaAndContactSection
          onOpenBooking={() => openBooking()}
          savedBookings={savedBookings}
        />
      </main>

      <SiteFooter />

      <BookingWizardModal
        open={bookingOpen}
        onOpenChange={setBookingOpen}
        {...(preselectedService ? { initialServiceId: preselectedService } : {})}
        {...(preselectedDoctor ? { initialDoctorId: preselectedDoctor } : {})}
        onBookingCreated={handleBookingCreated}
      />

      <FloatingUtilities onOpenBooking={() => openBooking()} />

      {mounted && (
        <Suspense fallback={null}>
          <ChatWidget onOpenBooking={() => openBooking()} />
        </Suspense>
      )}
    </div>
  );
}
