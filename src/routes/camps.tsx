import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  MapPin,
  Map as MapIcon,
  List,
  CalendarDays,
  Navigation,
  Clock,
  Stethoscope,
} from "lucide-react";
import { toast } from "sonner";
import { BottomNav } from "@/components/bottom-nav";
import { SosButton } from "@/components/sos-button";

export const Route = createFileRoute("/camps")({
  head: () => ({ meta: [{ title: "Health Camps" }] }),
  component: CampsPage,
});

type View = "map" | "list";

const CAMPS = [
  {
    name: "Free Eye & Vision Camp",
    org: "Lions Club",
    date: "Sat, 14 Jun · 9 AM",
    distance: "1.2 km away",
  },
  {
    name: "Diabetes & BP Screening",
    org: "City Health Dept.",
    date: "Sun, 15 Jun · 10 AM",
    distance: "3.6 km away",
  },
  {
    name: "Child Vaccination Drive",
    org: "Govt. Primary Center",
    date: "Wed, 18 Jun · 8 AM",
    distance: "4.1 km away",
  },
];

function CampsPage() {
  const [view, setView] = useState<View>("list");

  return (
    <div className="min-h-dvh bg-background pb-28">
      <div className="mx-auto w-full max-w-md px-5 pt-6">
        {/* Header */}
        <header className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Welfare</p>
          <h1 className="mt-1 text-2xl font-black text-foreground">Health Camps</h1>
          <p className="mt-1 text-sm text-muted-foreground">Free medical camps near you</p>
        </header>

        {/* View toggle */}
        <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl border-2 border-border bg-card p-1.5">
          <ToggleButton active={view === "map"} onClick={() => setView("map")} icon={MapIcon} label="Map View" />
          <ToggleButton active={view === "list"} onClick={() => setView("list")} icon={List} label="List View" />
        </div>

        {view === "map" ? (
          <MapView />
        ) : (
          <div className="mt-6 space-y-4">
            {CAMPS.map((c) => (
              <CampCard key={c.name} camp={c} />
            ))}
          </div>
        )}
      </div>

      <SosButton />
      <BottomNav />
    </div>
  );
}

function ToggleButton({
  active,
  onClick,
  icon: Icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: typeof MapIcon;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        "flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition " +
        (active ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground active:bg-muted")
      }
    >
      <Icon className="h-5 w-5" strokeWidth={2.5} />
      {label}
    </button>
  );
}

function MapView() {
  return (
    <div className="relative mt-6 h-[420px] w-full overflow-hidden rounded-3xl border-2 border-border bg-muted">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />
      {/* faux pins */}
      {[
        { top: "30%", left: "35%" },
        { top: "55%", left: "60%" },
        { top: "70%", left: "28%" },
      ].map((p, i) => (
        <span key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ top: p.top, left: p.left }}>
          <span className="absolute -inset-3 animate-ping rounded-full bg-secondary/20" />
          <span className="relative grid h-10 w-10 place-items-center rounded-full bg-secondary text-secondary-foreground shadow-lg">
            <Stethoscope className="h-5 w-5" strokeWidth={2.5} />
          </span>
        </span>
      ))}
      <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-card/90 px-3 py-1.5 text-xs font-bold text-foreground shadow backdrop-blur">
        <Navigation className="h-3.5 w-3.5 text-secondary" />
        {CAMPS.length} camps near you
      </div>
    </div>
  );
}

function CampCard({ camp }: { camp: (typeof CAMPS)[number] }) {
  return (
    <div className="rounded-2xl border-2 border-border bg-card p-4">
      <div className="flex items-start gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-secondary/15 text-secondary">
          <Stethoscope className="h-6 w-6" strokeWidth={2.25} />
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-extrabold leading-snug text-foreground">{camp.name}</h3>
          <p className="text-xs font-semibold text-muted-foreground">{camp.org}</p>
        </div>
      </div>

      <div className="mt-3 space-y-1.5">
        <p className="flex items-center gap-2 text-sm text-foreground">
          <CalendarDays className="h-4 w-4 text-primary" />
          {camp.date}
        </p>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 text-primary" />
          {camp.distance}
        </p>
      </div>

      <button
        type="button"
        onClick={() => toast.success("You're registered!", { description: camp.name })}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-secondary py-4 text-base font-bold text-secondary-foreground shadow active:scale-[0.99]"
      >
        <Clock className="h-5 w-5" />
        Register for Free
      </button>
    </div>
  );
}
