import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { TRUST_STATS } from "@/data/clinic";
import { toPersianDigits } from "@/lib/jalali";

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useReducedMotion();
  const [value, setValue] = useState(reduced ? target : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setValue(target);
      return;
    }
    let frame = 0;
    const duration = 950;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target, reduced]);

  return (
    <span ref={ref} className="text-2xl font-extrabold text-primary sm:text-3xl">
      {toPersianDigits(value.toLocaleString("en-US"))}
      {suffix}
    </span>
  );
}

export function TrustBar() {
  return (
    <section aria-label="آمار و شاخص‌های اعتماد کلینیک" className="border-y border-border/70 bg-secondary/45 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {TRUST_STATS.map((stat) => (
            <div
              key={stat.id}
              className="glass-panel rounded-3xl px-5 py-5 text-start transition-transform duration-300 hover:-translate-y-0.5"
            >
              <AnimatedNumber target={stat.target} suffix={stat.suffix} />
              <h2 className="mt-2 text-sm font-bold text-foreground sm:text-base">{stat.label}</h2>
              <p className="mt-1 text-xs leading-6 text-muted-foreground">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}