import {
  Plane,
  Ship,
  Truck,
  ShieldCheck,
  Clock,
  DollarSign,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const Services = () => {
  return (
    <section
      id="services"
      className="w-full border-t border-border bg-background py-16">
      <div className="mx-auto max-w-6xl space-y-8 px-4">
        {/* عنوان + وصف */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
              SERVICES
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Everything from{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
                port to warehouse
              </span>
              .
            </h2>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              We combine customs clearance, port handling, and domestic
              transport into a single, clear workflow tailored for Libya.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
            <Badge icon={<ShieldCheck className="h-3 w-3" />}>
              Licensed partners
            </Badge>
            <Badge icon={<Clock className="h-3 w-3" />}>24–48h average</Badge>
            <Badge icon={<DollarSign className="h-3 w-3" />}>
              Transparent pricing
            </Badge>
          </div>
        </div>

        {/* كروت الخدمات */}
        <div className="grid gap-5 md:grid-cols-3">
          <ServiceCard
            icon={<Ship className="h-5 w-5 text-sky-400" />}
            title="Customs & port clearance"
            points={[
              "MFZ paperwork & procedures",
              "Containers, LCL & parcels",
              "Pre-arrival document review",
            ]}
          />
          <ServiceCard
            icon={<Plane className="h-5 w-5 text-emerald-400" />}
            title="Port & yard handling"
            points={[
              "Gate in / out coordination",
              "Handling with local operators",
              "Damage & photo reporting",
            ]}
          />
          <ServiceCard
            icon={<Truck className="h-5 w-5 text-indigo-400" />}
            title="Domestic transport"
            points={[
              "From port to your warehouse",
              "Trusted truck network",
              "Tripoli, Misurata & beyond",
            ]}
          />
        </div>
      </div>
    </section>
  );
};

type ServiceCardProps = {
  icon: React.ReactNode;
  title: string;
  points: string[];
};

const ServiceCard = ({ icon, title, points }: ServiceCardProps) => {
  return (
    <Card className="h-full border-border bg-card/90 shadow-[0_18px_50px_rgba(15,23,42,0.2)]">
      <CardHeader className="mb-1 flex flex-row items-center gap-3 pb-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-muted">
          {icon}
        </div>
        <CardTitle className="text-sm font-semibold text-foreground">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 text-xs text-muted-foreground">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-2">
              <span className="mt-1 h-1 w-1 rounded-full bg-emerald-400" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

type BadgeProps = {
  icon?: React.ReactNode;
  children: React.ReactNode;
};

const Badge = ({ icon, children }: BadgeProps) => (
  <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/70 px-3 py-1 text-muted-foreground">
    {icon}
    <span>{children}</span>
  </div>
);

export default Services;
