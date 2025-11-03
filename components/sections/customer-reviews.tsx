"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { QuoteIcon } from "lucide-react";

const reviews = [
  {
    name: "Omar A.",
    role: "Importer • Electronics",
    text: "Clear updates from the port to our warehouse in Tripoli. Customs in Misurata was much faster than we expected.",
  },
  {
    name: "Sara M.",
    role: "Operations • Retail",
    text: "They handled containers and small parcels in one workflow. WhatsApp updates made it easy for our team.",
  },
  {
    name: "Khaled B.",
    role: "Logistics manager • Industrial",
    text: "Reliable lanes between Misurata and our factories. No surprises on pricing and timing so far.",
  },
  {
    name: "Fatima R.",
    role: "Small business • Fashion",
    text: "Helped us with smaller shipments and explained every step clearly. Good communication and timing.",
  },
  {
    name: "Mohamed S.",
    role: "Trading company • General cargo",
    text: "They advised us on documents before cargo arrived, which saved us time and delays at the port.",
  },
];

const CustomerReviews = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!trackRef.current) return;

    const el = trackRef.current;

    // نحتاج ننتظر لحد ما الـ layout يترسم عشان نقرأ scrollWidth
    const ctx = gsap.context(() => {
      const totalWidth = el.scrollWidth / 2; // لأننا مكررين الليست مرتين

      const tween = gsap.fromTo(
        el,
        { x: 0 },
        {
          x: -totalWidth,
          duration: 10,
          ease: "none",
          repeat: -1,
          onRepeat: () => {
            gsap.set(el, { x: 0 }); // نرجع البداية في كل دورة
          },
        }
      );

      return () => {
        tween.kill();
      };
    }, trackRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="reviews"
      className="w-full border-t border-border bg-background py-16">
      <div className="mx-auto max-w-6xl space-y-8 px-4">
        <div className="space-y-2 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
            REVIEWS
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            What our{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
              customers say
            </span>
            .
          </h2>
          <p className="mx-auto max-w-md text-sm text-muted-foreground">
            Importers and operations teams using Misurata Free Zone for faster
            clearance and more predictable delivery.
          </p>
        </div>

        {/* 🔥 Marquee reviews */}
        <div className="relative overflow-hidden px-2 py-4">
          <div ref={trackRef} className="flex gap-4">
            {/* نكرر الليست مرتين عشان الماركي يكون متصل */}
            {[...reviews, ...reviews].map((review, index) => (
              <Card
                key={`${review.name}-${index}`}
                className="review-card min-w-[260px] max-w-xs border-border bg-card/90 shadow-[0_12px_40px_rgba(15,23,42,0.25)]">
                <CardHeader className="flex flex-row items-start gap-3 pb-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-muted">
                    <QuoteIcon className="h-4 w-4 text-emerald-400" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-foreground">
                      {review.name}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {review.role}
                    </p>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    “{review.text}”
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;
