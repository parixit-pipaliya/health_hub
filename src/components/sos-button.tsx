import { toast } from "sonner";
import { Siren } from "lucide-react";

export function SosButton() {
  return (
    <button
      type="button"
      onClick={() =>
        toast.error("SOS activated", {
          description: "Connecting you to emergency services...",
        })
      }
      aria-label="Emergency SOS"
      className="fixed bottom-24 right-5 z-40 grid h-16 w-16 place-items-center rounded-full bg-destructive text-destructive-foreground shadow-[0_10px_30px_-5px_rgba(239,68,68,0.6)] ring-4 ring-destructive/20 transition active:scale-95"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-destructive/40" />
      <span className="relative flex flex-col items-center leading-none">
        <Siren className="h-6 w-6" />
        <span className="mt-0.5 text-[10px] font-black tracking-wider">SOS</span>
      </span>
    </button>
  );
}