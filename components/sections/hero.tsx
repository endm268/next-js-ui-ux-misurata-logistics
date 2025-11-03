import { Button } from "@/components/ui/button";
import { MapPin, ArrowRight, Plane, Truck, Package2 } from "lucide-react";

const Hero = () => {
  return (
    <section id="top" className="w-full  py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 md:flex-row md:items-center md:justify-between">
        {/* LEFT: copy */}
        <div className="max-w-xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground ring-1 ring-border/60">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400" />
            Misurata • Port-to-door logistics
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Manage every{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                shipment in Libya
              </span>{" "}
              from a single screen.
            </h1>
            <p className="text-sm text-muted-foreground sm:text-base">
              Create shipments, track containers, and handle customs in Misurata
              Free Zone with clear timelines and real-time status updates.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button className="flex items-center gap-2 rounded-full px-6 py-2 text-sm font-semibold shadow-lg shadow-sky-500/30 dark:shadow-emerald-500/30">
              New shipment
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="rounded-full px-6 py-2 text-sm font-semibold">
              Live tracking
            </Button>
          </div>

          <div className="flex flex-wrap gap-6 pt-2 text-xs text-muted-foreground">
            <Stat label="Avg. clearance" value="24–48h" />
            <Stat label="On-time delivery" value="98%" />
            <Stat label="Shipments / month" value="500+" />
          </div>
        </div>

        {/* RIGHT: dashboard-style card */}
        <div className="w-full max-w-md">
          <div className="rounded-3xl border border-border bg-card/90 p-4 shadow-[0_24px_70px_rgba(15,23,42,0.3)] backdrop-blur">
            {/* Header */}
            <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
              <div>
                <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                  Today&apos;s overview
                </p>
                <p className="text-sm font-semibold text-foreground">
                  Misurata Free Zone
                </p>
              </div>
              <div className="rounded-full bg-muted px-3 py-1 text-[11px] text-muted-foreground">
                UTC+2 · Live
              </div>
            </div>

            {/* Row 1 */}
            <ShipmentRow
              icon={<Plane className="h-3.5 w-3.5 text-foreground" />}
              title="Mac Mini M4 Pro"
              id="H314315796"
              route="Jersey City → Misurata"
              progress={70}
              tag="Clearing customs"
            />

            {/* Row 2 */}
            <ShipmentRow
              icon={<Truck className="h-3.5 w-3.5 text-foreground" />}
              title="iPhone 16"
              id="L814315788"
              route="Tripoli → Misurata"
              progress={35}
              tag="On the road"
              color="emerald"
            />

            {/* Row 3 */}
            <ShipmentRow
              icon={<Package2 className="h-3.5 w-3.5 text-foreground" />}
              title="Textiles container"
              id="C004215102"
              route="Port → Warehouse"
              progress={90}
              tag="Ready for pickup"
              color="sky"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

type StatProps = {
  label: string;
  value: string;
};

const Stat = ({ label, value }: StatProps) => (
  <div className="flex flex-col gap-1">
    <span className="text-[11px] uppercase tracking-wide text-muted-foreground">
      {label}
    </span>
    <span className="text-sm font-semibold text-foreground">{value}</span>
  </div>
);

type ShipmentRowProps = {
  icon: React.ReactNode;
  title: string;
  id: string;
  route: string;
  progress: number; // 0–100
  tag: string;
  color?: "indigo" | "emerald" | "sky";
};

const ShipmentRow = ({
  icon,
  title,
  id,
  route,
  progress,
  tag,
  color = "indigo",
}: ShipmentRowProps) => {
  const colorMap: Record<typeof color, string> = {
    indigo: "from-indigo-400 to-sky-400",
    emerald: "from-emerald-400 to-lime-300",
    sky: "from-sky-400 to-cyan-300",
  } as const;

  return (
    <div className="mb-3 last:mb-0 rounded-2xl bg-muted/70 p-3 text-xs text-muted-foreground">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-background/60">
            {icon}
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] text-muted-foreground/80">
              Shipment
            </span>
            <span className="text-sm font-semibold text-foreground">
              {title}
            </span>
          </div>
        </div>
        <span className="text-[10px] text-muted-foreground/80">ID: {id}</span>
      </div>

      <p className="mb-2 text-[11px] text-muted-foreground/90">{route}</p>

      <div className="mb-1 h-1.5 w-full rounded-full bg-background/40">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${colorMap[color]}`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-[10px] text-muted-foreground/90">
        <span>{tag}</span>
        <span>{progress}%</span>
      </div>
    </div>
  );
};

export default Hero;
