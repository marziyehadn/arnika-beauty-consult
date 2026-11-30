import { BookOpen, Clock } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BLOG_POSTS } from "@/data/clinic";
import { CLINIC_FAQS } from "@/data/faq";
import { FadeUp, StaggerGrid, StaggerItem } from "./MotionPrimitives";

export function FaqAndBlogSection() {
  return (
    <>
      {/* FAQ Accordion */}
      <section id="faq" className="section-blush py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-start">
            <h2 className="heading-section text-foreground">سوالات متداول</h2>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              پاسخ پرسش‌های پرتکرار درباره ایمنی، آمادگی قبل از جلسه، بارداری و ماندگاری خدمات.
            </p>
          </FadeUp>

          <FadeUp delay={0.08} className="mt-10 rounded-3xl border border-border bg-card p-4 shadow-sm sm:p-7">
            <Accordion type="single" collapsible className="w-full">
              {CLINIC_FAQS.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id} className="border-border/70">
                  <AccordionTrigger className="py-5 text-start text-sm font-bold text-foreground hover:text-primary hover:no-underline sm:text-base">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-start text-sm leading-8 text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeUp>
        </div>
      </section>

      {/* Blog Preview Cards (Visual showcase) */}
      <section aria-label="مجله آموزشی آرنیکا" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="max-w-2xl text-start">
            <h2 className="heading-section text-foreground">مجله آموزشی پوست و زیبایی</h2>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              یادداشت‌های کوتاه آموزشی برای تصمیم‌گیری آگاهانه و مراقبت اصولی روزانه (نمایشی).
            </p>
          </FadeUp>

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <StaggerItem key={post.id}>
                <article className="clinic-card flex h-full flex-col justify-between rounded-3xl p-6 text-start">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 font-medium text-primary">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="heading-card mt-5 text-foreground">{post.title}</h3>
                    <p className="mt-3 text-sm leading-8 text-muted-foreground">{post.excerpt}</p>
                  </div>
                  <div className="mt-6 border-t border-border/70 pt-4 text-xs text-muted-foreground">
                    <span>تاریخ انتشار نمونه: {post.date}</span>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}