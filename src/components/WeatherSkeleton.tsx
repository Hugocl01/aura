/** Esqueleto de carga que reproduce el layout mientras llega el primer pronóstico. */
export default function WeatherSkeleton() {
  return (
    <>
      <div className="flex flex-col items-center gap-3 lg:items-start">
        <div className="h-3 w-40 animate-pulse rounded-full bg-current/10" />
        <div className="h-16 w-16 animate-pulse rounded-full bg-current/10" />
        <div className="h-20 w-56 animate-pulse rounded-2xl bg-current/10" />
        <div className="h-3 w-64 animate-pulse rounded-full bg-current/10" />
        <div className="mt-2 h-28 w-full max-w-xs animate-pulse rounded-2xl bg-current/10" />
        <div className="flex w-full gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-24 w-16 shrink-0 animate-pulse rounded-2xl bg-current/10" />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-9">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-24 animate-pulse rounded-2xl bg-current/10" />
          ))}
        </div>
        <div className="flex flex-col gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-8 animate-pulse rounded-xl bg-current/5" />
          ))}
        </div>
      </div>
    </>
  );
}
