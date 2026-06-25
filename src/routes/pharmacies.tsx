import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  ChevronLeft,
  Pill,
  Star,
  MapPin,
  Phone,
  Navigation,
  BadgeCheck,
  Clock,
} from "lucide-react";
import { toast } from "sonner";
import { BottomNav } from "@/components/bottom-nav";
import { SosButton } from "@/components/sos-button";

export const Route = createFileRoute("/pharmacies")({
  head: () => ({ meta: [{ title: "Nearby Pharmacies" }] }),
  component: PharmaciesPage,
});

const PHARMACIES = [
  {
    name: "Apollo Pharmacy",
    tag: "24x7 · Home Delivery",
    distance: "0.6 km away",
    rating: 4.7,
    address: "Bannerghatta Road, Bangalore",
    phone: "+91 80 4040 1000",
    hours: "Open Now · 24 hours",
  },
  {
    name: "MedPlus",
    tag: "Generic & Branded Medicines",
    distance: "1.1 km away",
    rating: 4.5,
    address: "Koramangala 5th Block",
    phone: "+91 80 6741 6741",
    hours: "Open Now · Closes 11 PM",
  },
  {
    name: "Wellness Forever",
    tag: "Wellness & OTC · 24x7",
    distance: "2.3 km away",
    rating: 4.6,
    address: "Indiranagar 100ft Road",
    phone: "+91 80 4500 8900",
    hours: "Open Now · 24 hours",
  },
  {
    name: "Jan Aushadhi Kendra",
    tag: "Govt. Generic Medicines · Low Cost",
    distance: "3.0 km away",
    rating: 4.3,
    address: "BBMP Health Centre, Jayanagar",
    phone: "+91 80 2663 7788",
    hours: "Open Now · Closes 9 PM",
  },
  {
    name: "Netmeds Local",
    tag: "Express Delivery · Lab Tests",
    distance: "4.2 km away",
    rating: 4.4,
    address: "HSR Layout Sector 2",
    phone: "+91 80 7104 7104",
    hours: "Open Now · Closes 10 PM",
  },
];

function PharmaciesPage() {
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
        <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-secondary/30 bg-secondary/10 px-3 py-1.5 text-xs font-extrabold text-secondary">
          <BadgeCheck className="h-3.5 w-3.5" strokeWidth={2.75} />
          {PHARMACIES.length} Pharmacies Near You
        </div>

        <header className="mt-3">
          <h1 className="text-2xl font-black text-foreground">Find a Pharmacy</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Verified stores with 24x7 medicine availability nearby.
          </p>
        </header>

        <div className="mt-5 space-y-3">
          {PHARMACIES.map((p) => (
            <PharmacyCard key={p.name} pharmacy={p} />
          ))}
        </div>
      </div>

      <SosButton />
      <BottomNav />
    </div>
  );
}

function PharmacyCard({ pharmacy }: { pharmacy: (typeof PHARMACIES)[number] }) {
  return (
    <div className="rounded-2xl border-2 border-border bg-card p-4">
      <div className="flex items-start gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-secondary/15 text-secondary">
          <Pill className="h-6 w-6" strokeWidth={2.25} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-extrabold leading-snug text-foreground">{pharmacy.name}</h3>
          <p className="text-xs font-semibold text-muted-foreground">{pharmacy.tag}</p>
        </div>
        <span className="flex shrink-0 items-center gap-1 rounded-lg bg-success/10 px-2 py-1 text-xs font-black text-success">
          <Star className="h-3.5 w-3.5 fill-current" />
          {pharmacy.rating}
        </span>
      </div>

      <div className="mt-3 space-y-1.5">
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 text-primary" />
          {pharmacy.address} · {pharmacy.distance}
        </p>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4 text-primary" />
          {pharmacy.hours}
        </p>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Phone className="h-4 w-4 text-primary" />
          {pharmacy.phone}
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => toast.success("Opening directions", { description: pharmacy.name })}
          className="flex items-center justify-center gap-2 rounded-xl bg-secondary py-3 text-sm font-bold text-secondary-foreground shadow active:scale-[0.99]"
        >
          <Navigation className="h-4 w-4" />
          Directions
        </button>
        <button
          type="button"
          onClick={() => toast.success("Calling pharmacy", { description: pharmacy.phone })}
          className="flex items-center justify-center gap-2 rounded-xl border-2 border-border bg-card py-3 text-sm font-bold text-foreground active:bg-muted"
        >
          <Phone className="h-4 w-4" />
          Call Now
        </button>
      </div>
    </div>
  );
}
