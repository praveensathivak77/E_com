export default function ProductLoading() {
  return (
    <main className="min-h-screen px-5 pt-28 lg:px-8">
      <section className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.08fr_.92fr]">
        <div className="h-[540px] animate-pulse rounded-lg border border-white/10 bg-white/5" />
        <div className="space-y-5 pt-10">
          <div className="h-5 w-36 animate-pulse rounded bg-white/10" />
          <div className="h-16 w-4/5 animate-pulse rounded bg-white/10" />
          <div className="h-28 w-full animate-pulse rounded bg-white/10" />
          <div className="grid grid-cols-3 gap-3">
            <div className="h-24 animate-pulse rounded bg-white/10" />
            <div className="h-24 animate-pulse rounded bg-white/10" />
            <div className="h-24 animate-pulse rounded bg-white/10" />
          </div>
        </div>
      </section>
    </main>
  );
}
