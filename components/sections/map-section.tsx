import { MapPin, Navigation2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const MapSection = () => {
  return (
    <section
      id="map"
      className="w-full border-t border-border bg-background py-16">
      <div className="mx-auto max-w-6xl space-y-8 px-4">
        {/* Header */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
              MAP
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Where we{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
                operate
              </span>
              .
            </h2>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              Misurata Free Zone as main hub with daily lanes connecting Tripoli
              and other Libyan cities.
            </p>
          </div>

          <div className="flex flex-col items-start gap-1 text-xs text-muted-foreground md:items-end">
            <div className="inline-flex items-center gap-2 rounded-full bg-muted/70 px-3 py-1">
              <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              <span>Misurata Free Zone · Libya</span>
            </div>
            <span>
              Use this map as a reference when you share pickup and delivery
              locations.
            </span>
          </div>
        </div>

        {/* Map card */}
        <Card className="relative overflow-hidden border-border bg-card/90 shadow-[0_24px_70px_rgba(15,23,42,0.25)]">
          {/* subtle glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-emerald-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -left-16 bottom-0 h-32 w-32 rounded-full bg-sky-400/10 blur-3xl" />

          <CardHeader className="relative z-10 flex flex-row items-center justify-between pb-3">
            <div>
              <CardTitle className="text-sm font-semibold text-foreground">
                Misurata Free Zone
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Main logistics hub and customs operations.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-[11px] text-muted-foreground">
              <Navigation2 className="h-3.5 w-3.5" />
              Open in Google Maps
            </div>
          </CardHeader>

          <CardContent className="relative z-10">
            <div className="relative h-72 overflow-hidden rounded-2xl border border-border md:h-80">
              <iframe
                title="Misurata Free Zone map"
                src="https://www.google.com/maps?q=Misurata+Free+Zone&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
              {/* gradient overlay for dark theme edges */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/10 via-transparent to-background/5" />
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default MapSection;
