import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { getClinicChatReply } from "@/lib/chat-rules";

const chatRequestSchema = z.object({
  message: z.string().trim().min(1, "پیام نمی‌تواند خالی باشد.").max(500, "پیام بیش از حد طولانی است."),
});

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let raw: unknown;
        try {
          raw = await request.json();
        } catch {
          return Response.json(
            { ok: false, error: "فرمت درخواست معتبر نیست." },
            { status: 400 },
          );
        }

        const parsed = chatRequestSchema.safeParse(raw);
        if (!parsed.success) {
          return Response.json(
            { ok: false, error: parsed.error.issues[0]?.message ?? "پیام نامعتبر است." },
            { status: 400 },
          );
        }

        // Modular handler: swap `getClinicChatReply` with an AI model call when needed.
        const result = getClinicChatReply(parsed.data.message);
        return Response.json({ ok: true, ...result }, { status: 200 });
      },
    },
  },
});