import Image from "next/image";
import { Truck, Radio } from "lucide-react";

const Network = () => {
  return (
    <section className="w-full bg-[#020616] py-16 text-slate-50">
      <div className="mx-auto max-w-6xl space-y-8 px-4">
        {/* HEADER */}
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-sky-400">
              Network
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
              A network built for{" "}
              <span className="text-sky-400">Libyan routes.</span>
            </h2>
            <p className="mt-3 max-w-md text-sm text-slate-300/90">
              From Misurata Free Zone we connect to main cities and industrial
              zones with fixed lanes and trusted trucking partners.
            </p>
          </div>

          <div className="flex flex-col gap-3 text-xs text-slate-200">
            <NetworkStat
              icon={<Truck className="h-3.5 w-3.5 text-emerald-300" />}
              label="Active trucks"
              value="40+"
            />
            <NetworkStat
              icon={<Radio className="h-3.5 w-3.5 text-sky-300" />}
              label="Live-tracked routes"
              value="20+ / day"
            />
          </div>
        </div>

        {/* IMAGE ONLY */}
        <div className="rounded-[2.5rem] border border-slate-800/70 bg-[#040b18] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.85)]">
          <div className="overflow-hidden rounded-[2rem]">
            <Image
              src="/network-section.png"
              alt="Network coverage and main hubs in Libya"
              width={1440}
              height={600}
              className="h-auto w-full object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

type NetworkStatProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
};

const NetworkStat = ({ icon, label, value }: NetworkStatProps) => (
  <div className="flex items-center gap-3">
    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#040b18]">
      {icon}
    </div>
    <div className="flex flex-col">
      <span className="text-[11px] text-slate-400">{label}</span>
      <span className="text-sm font-semibold text-slate-50">{value}</span>
    </div>
  </div>
);

export default Network;
