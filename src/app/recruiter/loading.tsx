export default function Loading() {
  return (
    <div className="flex flex-col gap-xl">
      <div className="h-8 w-72 animate-pulse rounded-md bg-surface-container" />
      <div className="grid grid-cols-2 gap-md lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-20 animate-pulse rounded-xl bg-surface-container" />
        ))}
      </div>
      <div className="flex flex-col gap-md">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-xl bg-surface-container" />
        ))}
      </div>
    </div>
  );
}
