// loading.js is shown by Next.js while a route is preparing to load.
// It is a Server Component and uses Tailwind's "animate-pulse" for a simple skeleton.

export default function Loading() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6" aria-busy="true">
      <div className="animate-pulse space-y-6">
        <div className="h-9 w-64 rounded-xl bg-slate-200" />
        <div className="h-5 w-full max-w-xl rounded-lg bg-slate-200" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={`skeleton-${item}`}
              className="h-64 rounded-2xl border border-slate-200 bg-white p-6"
            >
              <div className="h-12 w-12 rounded-xl bg-slate-200" />
              <div className="mt-5 h-6 w-36 rounded-lg bg-slate-200" />
              <div className="mt-3 h-4 w-full rounded bg-slate-100" />
              <div className="mt-2 h-4 w-4/5 rounded bg-slate-100" />
              <div className="mt-8 h-10 w-full rounded-xl bg-slate-200" />
            </div>
          ))}
        </div>
        <p className="text-sm text-slate-500">Loading your page...</p>
      </div>
    </main>
  );
}
