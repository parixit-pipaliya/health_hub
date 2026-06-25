import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import {
  ScanLine,
  CheckCircle2,
  Upload,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { BottomNav } from "@/components/bottom-nav";
import { SosButton } from "@/components/sos-button";

export const Route = createFileRoute("/schemes")({
  head: () => ({ meta: [{ title: "Government Schemes" }] }),
  component: SchemesPage,
});

const SCHEMES = [
  {
    title: "Ayushman Bharat (PM-JAY)",
    benefit: "Free hospital care up to ₹5 lakh per family / year",
  },
  {
    title: "Janani Suraksha Yojana",
    benefit: "Cash help for safe delivery & newborn care",
  },
  {
    title: "PM National Dialysis Programme",
    benefit: "Free dialysis sessions at district hospitals",
  },
  {
    title: "Rashtriya Bal Swasthya Karyakram",
    benefit: "Free health screening & treatment for children",
  },
];

function SchemesPage() {
  const [scanned, setScanned] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const runScan = () => {
    toast("Scanning card...", { description: "Reading your details" });
    setTimeout(() => {
      setScanned(true);
      toast.success("Matches found", { description: "Schemes you may be eligible for" });
    }, 1500);
  };

  const onPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) runScan();
  };

  return (
    <div className="min-h-dvh bg-background pb-28">
      <div className="mx-auto w-full max-w-md px-5 pt-6">
        {/* Header */}
        <header className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Welfare</p>
          <h1 className="mt-1 text-2xl font-black text-foreground">Government Schemes</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Scan your card to find benefits you qualify for
          </p>
        </header>

        {/* OCR Scanner */}
        <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden rounded-3xl bg-foreground/90">
          {/* viewfinder overlay */}
          <div className="absolute inset-0 grid place-items-center">
            <div className="relative h-[62%] w-[82%] rounded-2xl">
              {/* corner guides */}
              <span className="absolute left-0 top-0 h-9 w-9 rounded-tl-2xl border-l-4 border-t-4 border-secondary" />
              <span className="absolute right-0 top-0 h-9 w-9 rounded-tr-2xl border-r-4 border-t-4 border-secondary" />
              <span className="absolute bottom-0 left-0 h-9 w-9 rounded-bl-2xl border-b-4 border-l-4 border-secondary" />
              <span className="absolute bottom-0 right-0 h-9 w-9 rounded-br-2xl border-b-4 border-r-4 border-secondary" />
              {/* scanning line */}
              <span className="absolute inset-x-3 top-1/2 h-0.5 animate-pulse bg-secondary/80 shadow-[0_0_12px_var(--color-secondary)]" />
              <div className="absolute inset-0 grid place-items-center px-4 text-center">
                <span className="text-sm font-semibold text-background/90">
                  Place Ayushman Card or ID here
                </span>
              </div>
            </div>
          </div>

          {/* scan button */}
          <button
            type="button"
            onClick={runScan}
            className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-secondary px-5 py-3 text-sm font-bold text-secondary-foreground shadow-lg active:scale-95"
          >
            <ScanLine className="h-5 w-5" strokeWidth={2.5} />
            Scan Card
          </button>
        </div>

        {/* upload alternative */}
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-border bg-card py-3.5 text-sm font-bold text-foreground active:bg-muted"
        >
          <Upload className="h-5 w-5 text-primary" />
          Upload from Gallery
        </button>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onPick} />

        {/* Matches Found */}
        <section className="mt-8">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-secondary" strokeWidth={2.5} />
            <h2 className="text-lg font-black text-foreground">Matches Found</h2>
            {scanned && (
              <span className="ml-auto rounded-full bg-secondary/15 px-2.5 py-0.5 text-xs font-bold text-secondary">
                {SCHEMES.length} eligible
              </span>
            )}
          </div>

          {!scanned ? (
            <div className="mt-4 rounded-2xl border-2 border-dashed border-border bg-card p-6 text-center">
              <ShieldCheck className="mx-auto h-9 w-9 text-muted-foreground" />
              <p className="mt-3 text-sm text-muted-foreground">
                Scan your card to see government schemes matched to you.
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {SCHEMES.map((s) => (
                <SchemeCard key={s.title} title={s.title} benefit={s.benefit} />
              ))}
            </div>
          )}
        </section>
      </div>

      <SosButton />
      <BottomNav />
    </div>
  );
}

function SchemeCard({ title, benefit }: { title: string; benefit: string }) {
  return (
    <div className="rounded-2xl border-2 border-border bg-card p-4">
      <h3 className="text-base font-extrabold leading-snug text-foreground">{title}</h3>
      <div className="mt-2 flex items-start gap-2">
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary" strokeWidth={2.5} />
        <p className="text-sm text-muted-foreground">{benefit}</p>
      </div>
      <button
        type="button"
        onClick={() => toast.success("Starting application", { description: title })}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground shadow active:scale-[0.99]"
      >
        Apply Now
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
