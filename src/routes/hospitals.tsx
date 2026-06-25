import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  Hospital,
  Star,
  MapPin,
  Phone,
  Navigation,
  ArrowLeft,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { toast } from "sonner";
import { BottomNav } from "@/components/bottom-nav";
import { SosButton } from "@/components/sos-button";

export const Route = createFileRoute("/hospitals")({
  head: () => ({ meta: [{ title: "Best Private Hospitals" }] }),
  component: HospitalsPage,
});

const HOSPITALS = [
  {
    name: "Apollo Hospitals",
    specialty: "Multi-Specialty · 24x7 Emergency",
    distance: "2.1 km away",
    rating: 4.8,
    address: "Bannerghatta Road, Bangalore",
    phone: "+91 80 4030 4050",
  },
  {
    name: "Fortis Healthcare",
    specialty: "Cardiac & Orthopedic Care",
    distance: "3.4 km away",
    rating: 4.7,
    address: "Cunningham Road, Bangalore",
    phone: "+91 80 4195 4444",
  },
  {
    name: "Manipal Hospital",
    specialty: "Oncology & Critical Care",
    distance: "5.2 km away",
    rating: 4.6,
    address: "Old Airport Road, Bangalore",
    phone: "+91 80 2502 4444",
  },
  {
    name: "Narayana Health",
    specialty: "Affordable Multi-Specialty",
    distance: "6.8 km away",
    rating: 4.5,
    address: "Hosur Road, Bangalore",
    phone: "+91 80 7123 4567",
  },
];

function HospitalsPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<"distance" | "rating">("rating");

  const sorted = [...HOSPITALS].sort((a, b) => {
    if (filter === "rating") return b.rating - a.rating;
    return parseFloat(a.distance) - parseFloat(b.distance);
  });

  return (
    <div className="min-h-dvh bg-background pb-28">
      <div className="mx-auto w-full max-w-md px-5 pt-6">
        {/* Header */}
        <header className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate({ to: "/triage-results" })}
            aria-label="Go back"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-border bg-card text-foreground active:bg-muted"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Care Options
            </p>
            <h1 className="text-2xl font-black text-foreground">Best Private Hospitals</h1>
          </div>
        </header>

        <p className="mt-2 text-sm text-muted-foreground">
          Top-rated private hospitals near you, sorted by quality and distance.
        </p>

        {/* Filter */}
        <div className="mt-5 flex items-center gap-2 rounded-2xl border-2 border-border bg-card p-1.5">
          <FilterButton
            active={filter === "rating"}
            onClick={() => setFilter("rating")}
            icon={Star}
            label="Top Rated"
          />
          <FilterButton
            active={filter === "distance"}
            onClick={() => setFilter("distance")}
            icon={MapPin}
            label="Nearest"
          />
        </div>

        {/* Search hint */}
        <div className="mt-4 flex items-center gap-2 rounded-xl border-2 border-border bg-card px-3 py-2 text-muted-foreground">
          <Search className="h-4 w-4" />
          <span className="text-sm font-medium">Search hospitals, specialities...</span>
          <SlidersHorizontal className="ml-auto h-4 w-4" />
        </div>

        {/* Hospital list */}
        <div className="mt-6 space-y-4">
          {sorted.map((h) => (
            <HospitalCard key={h.name} hospital={h} />
          ))}
        </div>
      </div>

      <SosButton />
      <BottomNav />
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  icon: Icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: typeof Star;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        "flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition " +
        (active ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground active:bg-muted")
      }
    >
      <Icon className="h-4 w-4" strokeWidth={2.5} />
      {label}
    </button>
  );
}

function HospitalCard({ hospital }: { hospital: (typeof HOSPITALS)[number] }) {
  return (
    <div className="rounded-2xl border-2 border-border bg-card p-4">
      <div className="flex items-start gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
          <Hospital className="h-6 w-6" strokeWidth={2.25} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-extrabold leading-snug text-foreground">{hospital.name}</h3>
          <p className="text-xs font-semibold text-muted-foreground">{hospital.specialty}</p>
        </div>
        <span className="flex shrink-0 items-center gap-1 rounded-lg bg-success/10 px-2 py-1 text-xs font-black text-success">
          <Star className="h-3.5 w-3.5 fill-current" />
          {hospital.rating}
        </span>
      </div>

      <div className="mt-3 space-y-1.5">
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 text-primary" />
          {hospital.address} · {hospital.distance}
        </p>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Phone className="h-4 w-4 text-primary" />
          {hospital.phone}
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => toast.success("Opening directions", { description: hospital.name })}
          className="flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground shadow active:scale-[0.99]"
        >
          <Navigation className="h-4 w-4" />
          Directions
        </button>
        <button
          type="button"
          onClick={() => toast.success("Calling hospital", { description: hospital.phone })}
          className="flex items-center justify-center gap-2 rounded-xl border-2 border-border bg-card py-3 text-sm font-bold text-foreground active:bg-muted"
        >
          <Phone className="h-4 w-4" />
          Call Now
        </button>
      </div>
    </div>
  );
}
