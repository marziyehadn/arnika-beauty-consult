import { useEffect, useRef, useState } from "react";
import { CalendarCheck, MessageSquareText, SendHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CHAT_DISCLAIMER, DEFAULT_QUICK_REPLIES, type ChatReplyPayload } from "@/lib/chat-rules";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  suggestedAction?: "open-booking";
}

interface ChatWidgetProps {
  onOpenBooking: () => void;
}

export function ChatWidget({ onOpenBooking }: ChatWidgetProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [quickReplies, setQuickReplies] = useState<string[]>(DEFAULT_QUICK_REPLIES);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "سلام! به دستیار راهنمای کلینیک زیبایی آرنیکا خوش آمدید. چطور می‌توانم کمکتان کنم؟",
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, typing, open]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || typing) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = (await res.json()) as { ok?: boolean } & Partial<ChatReplyPayload>;
      await new Promise((resolve) => setTimeout(resolve, 380));

      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        sender: "bot",
        text: data.reply ?? "متاسفانه در دریافت پاسخ مشکلی رخ داد. لطفاً دوباره امتحان کنید.",
        ...(data.suggestedAction ? { suggestedAction: data.suggestedAction } : {}),
      };
      setMessages((prev) => [...prev, botMsg]);
      if (data.quickReplies && data.quickReplies.length > 0) {
        setQuickReplies(data.quickReplies);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: "bot",
          text: "ارتباط موقتاً برقرار نشد. می‌توانید مستقیم نوبت مشاوره رزرو کنید.",
          suggestedAction: "open-booking",
        },
      ]);
    } finally {
      setTyping(false);
    }
  };

  return (
    <div className="fixed bottom-20 end-4 z-50 md:bottom-6 md:end-6">
      {open && (
        <section
          aria-label="پنجره گفت‌وگوی راهنمای کلینیک آرنیکا"
          className="mb-3 flex h-[480px] max-h-[75vh] w-[min(92vw,370px)] flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between bg-primary px-4 py-3.5 text-primary-foreground">
            <div className="flex items-center gap-2.5 text-start">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/15">
                <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                <span className="absolute bottom-0 start-0 h-2.5 w-2.5 rounded-full bg-success ring-2 ring-primary" />
              </span>
              <div>
                <p className="text-sm font-bold leading-tight">دستیار کلینیک آرنیکا</p>
                <p className="text-[11px] opacity-85">آنلاین • پاسخ‌گوی سریع</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="بستن پنجره چت"
              className="cursor-pointer rounded-full p-1.5 transition-colors hover:bg-primary-foreground/15"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Fixed Medical Disclaimer */}
          <div className="border-b border-border bg-secondary/65 px-3.5 py-2 text-start text-[11px] leading-5 text-foreground">
            {CHAT_DISCLAIMER}
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-background/60 p-3.5">
            {messages.map((m) => (
              <div key={m.id} className={`flex flex-col ${m.sender === "user" ? "items-start" : "items-end"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-start text-xs leading-6 ${
                    m.sender === "user"
                      ? "rounded-ts-sm bg-primary text-primary-foreground"
                      : "rounded-te-sm border border-border bg-card text-foreground shadow-2xs"
                  }`}
                >
                  {m.text}
                  {m.suggestedAction === "open-booking" && (
                    <Button
                      type="button"
                      variant="soft"
                      size="sm"
                      className="mt-2.5 w-full"
                      onClick={() => {
                        setOpen(false);
                        onOpenBooking();
                      }}
                    >
                      <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      شروع رزرو آنلاین
                    </Button>
                  )}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex items-end justify-end">
                <div className="rounded-2xl border border-border bg-card px-3.5 py-2 text-xs text-muted-foreground">
                  در حال تایپ...
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Quick replies */}
          <div className="flex flex-wrap gap-1.5 border-t border-border/70 bg-card px-3 py-2">
            {quickReplies.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => void sendMessage(q)}
                className="cursor-pointer rounded-full border border-border bg-secondary/50 px-2.5 py-1 text-[11px] font-medium text-foreground transition-colors hover:border-primary hover:bg-secondary"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-border bg-card p-2.5"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="پیام خود را بنویسید..."
              aria-label="متن پیام به چت‌بات"
              className="h-9 rounded-full text-xs"
            />
            <Button type="submit" size="icon" variant="hero" disabled={typing || !input.trim()} aria-label="ارسال پیام">
              <SendHorizontal className="h-4 w-4 rotate-180" aria-hidden="true" />
            </Button>
          </form>
        </section>
      )}

      {/* Floating Toggle Button (Bottom-Left in RTL via end-4/end-6) */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "بستن چت‌بات راهنما" : "باز کردن چت‌بات راهنمای کلینیک"}
        aria-expanded={open}
        className="relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl transition-transform duration-200 hover:scale-105 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        {open ? <X className="h-6 w-6" /> : <MessageSquareText className="h-6 w-6" />}
        {!open && (
          <span
            aria-hidden="true"
            className="absolute top-0.5 start-0.5 flex h-3.5 w-3.5 items-center justify-center"
          >
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success ring-2 ring-background" />
          </span>
        )}
      </button>
    </div>
  );
}