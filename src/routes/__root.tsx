import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  ScriptOnce,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="hero-mesh flex min-h-screen items-center justify-center bg-background px-4 py-16">
      <div className="glass-panel max-w-md rounded-3xl p-8 text-center">
        <p className="text-sm font-medium text-primary">کلینیک زیبایی آرنیکا</p>
        <h1 className="mt-2 text-7xl font-extrabold text-foreground">۴۰۴</h1>
        <h2 className="mt-4 text-xl font-bold text-foreground">صفحه مورد نظر پیدا نشد</h2>
        <p className="mt-3 text-sm leading-8 text-muted-foreground">
          ممکن است آدرس صفحه تغییر کرده باشد یا این بخش در نسخه دموی کلینیک وجود نداشته باشد.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="hero-mesh flex min-h-screen items-center justify-center bg-background px-4 py-16">
      <div className="glass-panel max-w-md rounded-3xl p-8 text-center">
        <h1 className="text-xl font-bold text-foreground">
          خطایی در بارگذاری صفحه رخ داد
        </h1>
        <p className="mt-3 text-sm leading-8 text-muted-foreground">
          لطفاً دوباره تلاش کنید یا به صفحه اصلی کلینیک زیبایی آرنیکا بازگردید.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            تلاش مجدد
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-input bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            صفحه اصلی
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "کلینیک زیبایی آرنیکا | مشاوره و نوبت‌دهی آنلاین" },
      {
        name: "description",
        content:
          "کلینیک زیبایی آرنیکا؛ ارائه خدمات تخصصی پوست، مو، لیزر و جوان‌سازی با نوبت‌دهی آنلاین و مشاوره اولیه رایگان (پروژه نمونه).",
      },
      { property: "og:title", content: "کلینیک زیبایی آرنیکا | مشاوره و نوبت‌دهی آنلاین" },
      {
        property: "og:description",
        content:
          "خدمات تخصصی زیبایی، پوست و لیزر در محیطی آرام و مدرن با امکان رزرو آنلاین مشاوره رایگان.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fa_IR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;700;800&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ScriptOnce>{`try{var t=localStorage.getItem("arnika-theme");if(t==="dark"){document.documentElement.classList.add("dark")}}catch(e){}`}</ScriptOnce>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <Toaster position="top-center" dir="rtl" richColors />
    </QueryClientProvider>
  );
}
