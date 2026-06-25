import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  ChevronLeft,
  Hospital,
  Star,
  MapPin,
  Phone,
  Navigation,
  BadgeCheck,
} from "lucide-react";
import { toast } from "sonner";
import { BottomNav } from "@/components/bottom-nav";
import { SosButton } from "@/components/sos-button";

export const Route = createFileRoute("/hospitals")({
  head: () => ({ meta: [{ title: "Nearby Hospitals" }] }),
  component: HospitalsPage,
});

const PRIVATE_HOSPITALS = [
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
  {
    name: "Columbia Asia Hospital",
    specialty: "General Medicine & Pediatrics",
    distance: "7.5 km away",
    rating: 4.4,
    address: "Hebbal, Bangalore",
    phone: "+91 80 6165 6262",
  },
];

function HospitalsPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-dvh bg-background pb-28">
      <div className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-md items-center gap-2 px-4 py-3">
          <button
            type="button"
            onClick={() => navigate({ to: "/home" })}
            className="-ml-1 flex items-center gap-1 rounded-xl px-2 py-1.5 text-sm font-bold text-foreground active:bg-muted"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
            Back to Home
          </button>
        </div>
      </div>

      <div className="mx-auto w-full max-w-md px-5 pt-5">
        <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-extrabold text-primary">
          <BadgeCheck className="h-3.5 w-3.5" strokeWidth={2.75} />
          {PRIVATE_HOSPITALS.length} Hospitals Near You
        </div>

        <header className="mt-3">
          <h1 className="text-2xl font-black text-foreground">Find a Hospital</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Top-rated multi-specialty hospitals around your location.
          </p>
        </header>

        <div className="mt-5 flex items-center justify-between">
          <p className="text-sm font-bold text-muted-foreground">Sorted by top rated</p>
          <span className="text-xs font-semibold text-muted-foreground">Bangalore area</span>
        </div>

        <div className="mt-3 space-y-3">
          {PRIVATE_HOSPITALS.map((h) => (
            <HospitalCard key={h.name} hospital={h} />
          ))}
        </div>
      </div>

      <SosButton />
      <BottomNav />
    </div>
  );
}

function HospitalCard({ hospital }: { hospital: (typeof PRIVATE_HOSPITALS)[number] }) {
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
