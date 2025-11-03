"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const Quote = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // هنا تقدر تربط API / Route Handler لاحقاً
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section
      id="quote"
      className="w-full border-t border-border bg-background py-16">
      <div className="mx-auto max-w-6xl space-y-6 px-4">
        <div className="space-y-2 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
            QUOTE
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Request a{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
              shipment quote
            </span>
            .
          </h2>
          <p className="mx-auto max-w-md text-sm text-muted-foreground">
            Share a few details about your shipment and we&apos;ll get back with
            a clear estimate during working hours.
          </p>
        </div>

        <Card className="relative overflow-hidden border-border bg-card/90 shadow-[0_18px_50px_rgba(15,23,42,0.25)]">
          {/* subtle glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-emerald-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -left-16 bottom-0 h-32 w-32 rounded-full bg-sky-400/10 blur-3xl" />

          <CardHeader className="relative z-10 pb-2">
            <CardTitle className="text-sm font-semibold text-foreground">
              Shipment information
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Full name" name="fullName" required />
                <Field label="Phone / WhatsApp" name="phone" required />
                <Field label="Origin (port / city)" name="origin" />
                <Field
                  label="Destination (city / warehouse)"
                  name="destination"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="details"
                  className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Shipment details
                </Label>
                <Textarea
                  id="details"
                  name="details"
                  rows={4}
                  className="text-sm"
                  placeholder="Type, volume, weight, Incoterms, preferred dates..."
                />
              </div>

              <div className="mt-4 flex flex-col gap-3 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
                <div>
                  <p>We usually respond within a few business hours.</p>
                  <p className="text-[11px] text-muted-foreground/80">
                    Working hours: Sat–Thu · 9:00 – 17:00 (Libya time)
                  </p>
                </div>
                <Button
                  type="submit"
                  className="rounded-full px-6 py-2 text-sm font-semibold shadow-lg shadow-emerald-500/30">
                  {sent ? "Request sent ✓" : "Send quote request"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

type FieldProps = {
  label: string;
  name: string;
  required?: boolean;
};

const Field = ({ label, name, required }: FieldProps) => (
  <div className="space-y-2 text-xs">
    <Label
      htmlFor={name}
      className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
      {label} {required && <span className="text-emerald-400">*</span>}
    </Label>
    <Input id={name} name={name} required={required} className="h-9 text-sm" />
  </div>
);

export default Quote;
