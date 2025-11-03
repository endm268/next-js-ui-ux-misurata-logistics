import { ArrowRight, FileCheck2, Ship, Truck } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const HowItWorks = () => {
  const steps = [
    {
      icon: <FileCheck2 className="h-5 w-5 text-emerald-400" />,
      label: "1. Share shipment details",
      desc: "Send us the invoice, packing list and basic route (port, city, delivery point).",
    },
    {
      icon: <Ship className="h-5 w-5 text-sky-400" />,
      label: "2. We clear & coordinate",
      desc: "We handle MFZ customs, port handling and schedule the right truck or pick-up time.",
    },
    {
      icon: <Truck className="h-5 w-5 text-indigo-400" />,
      label: "3. Delivery to your door",
      desc: "We move your cargo to your warehouse and confirm delivery with live updates.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="w-full border-t border-border bg-background py-16">
      <div className="mx-auto max-w-6xl space-y-8 px-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
              WORKFLOW
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              From first document{" "}
              <span className="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
                to final delivery
              </span>
              .
            </h2>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              One clear sequence for every shipment. No surprises, just three
              simple steps we repeat on every job.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400" />
            Typical timeline: 24–48h clearance + domestic delivery
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <Card
              key={step.label}
              className="flex h-full flex-col border-border bg-card/90 shadow-[0_18px_50px_rgba(15,23,42,0.2)]">
              <CardHeader className="flex flex-row items-center gap-3 pb-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-muted">
                  {step.icon}
                </div>
                <CardTitle className="text-sm font-semibold text-foreground">
                  {step.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">{step.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <ArrowRight className="h-3 w-3" />
          <span>
            Already have documents ready? Go straight to{" "}
            <span className="text-emerald-400">“Request a quote”</span> below.
          </span>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
