import { useEffect, useMemo } from "react";
import { useWaterLevel } from "@/context/WaterLevelContext";
import LocationSearch, { PlaceResult } from "@/components/search/LocationSearch";
import { SeasonalCharts } from "@/components/charts/SeasonalCharts";

export default function Index() {
  const { selectedLocation, setSelectedLocation } = useWaterLevel();

  useEffect(() => {
    document.title = selectedLocation?.description 
      ? `${selectedLocation.description} – DWLR` 
      : "DWLR – Seasonal Water Insights";
  }, [selectedLocation?.description]);

  const seed = useMemo(() => {
    if (selectedLocation?.lat && selectedLocation?.lng) {
      return Math.floor((selectedLocation.lat + selectedLocation.lng) * 1000);
    }
    return 42;
  }, [selectedLocation?.lat, selectedLocation?.lng]);
  
  const handleSelect = (place: PlaceResult) => {
    setSelectedLocation(place);
  };

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border bg-white/70 p-8 shadow-sm backdrop-blur dark:bg-zinc-900/50">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -left-10 -bottom-10 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative z-10 grid gap-6 sm:grid-cols-2 sm:items-center">
          <div className="space-y-4">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Seasonal Water Intelligence for India
            </h1>
            <p className="text-foreground/70">
              Explore water levels, seasonal trends, and safety insights across states and districts.
              Built for reliability, clarity, and action.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#search"
                className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm hover:opacity-90"
              >
                Start Exploring
              </a>
              <a
                href="#insights"
                className="inline-flex items-center rounded-md border px-4 py-2 text-sm font-semibold text-foreground/80 shadow-sm hover:bg-foreground/5"
              >
                View Insights
              </a>
            </div>
          </div>
          <div className="hidden sm:block">
            <div className="rounded-xl border bg-secondary/30 p-6 shadow-inner">
              <p className="text-sm text-foreground/70">
                Choose a location to visualize synthetic seasonal trends and quickly assess risk levels.
              </p>
              <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs">
                <div className="rounded-lg bg-white/70 p-3 shadow-sm dark:bg-zinc-950/30">
                  <div className="text-lg font-bold">700+</div>
                  <div className="text-foreground/60">Districts</div>
                </div>
                <div className="rounded-lg bg-white/70 p-3 shadow-sm dark:bg-zinc-950/30">
                  <div className="text-lg font-bold">All</div>
                  <div className="text-foreground/60">Seasons</div>
                </div>
                <div className="rounded-lg bg-white/70 p-3 shadow-sm dark:bg-zinc-950/30">
                  <div className="text-lg font-bold">Fast</div>
                  <div className="text-foreground/60">Insights</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search */}
      <section id="search" className="space-y-4">
        <LocationSearch 
          onSelect={handleSelect} 
          value={selectedLocation?.description || ''} 
        />
        {selectedLocation && (
          <div className="rounded-xl border bg-secondary/30 px-4 py-2 text-sm text-foreground/80">
            Showing insights for: <strong>{selectedLocation.description}</strong>
          </div>
        )}
      </section>
      <section id="insights">
        <SeasonalCharts seed={seed} />
      </section>
    </div>
  );
}
