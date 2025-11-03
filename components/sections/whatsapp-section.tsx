"use client";

import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

const WhatsAppSection = () => {
  return (
    <section className="w-full border-t border-border bg-background py-10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-r from-emerald-500/10 via-background to-sky-500/10 px-6 py-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] md:px-8 md:py-7">
          {/* subtle glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-emerald-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -left-16 bottom-0 h-32 w-32 rounded-full bg-sky-400/10 blur-3xl" />

          <div className="relative flex flex-col items-center gap-4 text-center md:flex-row md:items-center md:justify-between md:text-left">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/15 ring-1 ring-emerald-500/40">
                <MessageCircle className="h-5 w-5 text-emerald-500" />
              </div>
              <div className="space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-emerald-500">
                  WhatsApp
                </p>
                <h3 className="text-base font-semibold text-foreground sm:text-lg">
                  Need a quick answer about a shipment?
                </h3>
                <p className="text-sm text-muted-foreground">
                  Chat directly with our Misurata team on WhatsApp. Share
                  invoices, locations and photos to get a faster estimate.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-2 md:items-end">
              <Button
                asChild
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 hover:bg-emerald-600">
                <a
                  href="https://wa.me/218910000000"
                  target="_blank"
                  rel="noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </Button>
              <span className="text-[11px] text-muted-foreground">
                Available Sat–Thu · 9:00 – 17:00 (Libya time)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatsAppSection;
