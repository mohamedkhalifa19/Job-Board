export default function Loading() {
  return (
    <div className="content-container flex flex-col gap-lg py-xl">
      <div className="h-8 w-64 animate-pulse rounded-md bg-surface-container" />
      <div className="h-12 w-full animate-pulse rounded-xl bg-surface-container" />
      <div className="grid grid-cols-1 gap-md md:grid-cols-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-40 animate-pulse rounded-xl bg-surface-container" />
        ))}
      </div>
    </div>
  );
}
