import { createFileRoute } from "@tanstack/react-router";
import { bookingApiSchema, generateTrackingCode } from "@/lib/jalali";

export const Route = createFileRoute("/api/booking")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let raw: unknown;
        try {
          raw = await request.json();
        } catch {
          return Response.json(
            { ok: false, error: "فرمت درخواست ارسالی معتبر نیست." },
            { status: 400 },
          );
        }

        const parsed = bookingApiSchema.safeParse(raw);
        if (!parsed.success) {
          const firstIssue = parsed.error.issues[0]?.message ?? "لطفاً اطلاعات فرم را بررسی کنید.";
          return Response.json({ ok: false, error: firstIssue }, { status: 400 });
        }

        // Simulated booking confirmation — replace with database persistence when backend is connected.
        const trackingCode = generateTrackingCode();
        const booking = {
          ...parsed.data,
          trackingCode,
          createdAt: new Date().toISOString(),
        };

        return Response.json(
          {
            ok: true,
            simulated: true,
            message: "درخواست نوبت مشاوره شما در نسخه دمو با موفقیت ثبت شد.",
            booking,
          },
          { status: 201 },
        );
      },
    },
  },
});