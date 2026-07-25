export default function Loading() {
  return (
    <main className="min-h-screen bg-paper px-6 py-10 text-ink">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center justify-center">
        <div className="w-full max-w-4xl overflow-hidden rounded-[2rem] border border-line bg-paper-raised shadow-[0_24px_80px_-54px_rgba(16,20,46,0.35)]">
          <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-6 border-b border-line p-8 sm:p-10 lg:border-b-0 lg:border-r">
              <div className="h-3 w-32 animate-pulse rounded-full bg-accent-blue/20" />
              <div className="space-y-3">
                <div className="h-14 w-full max-w-xl animate-pulse rounded-2xl bg-line/70" />
                <div className="h-14 w-4/5 animate-pulse rounded-2xl bg-line/60" />
              </div>
              <div className="space-y-3">
                <div className="h-4 w-full max-w-lg animate-pulse rounded-full bg-line/50" />
                <div className="h-4 w-5/6 animate-pulse rounded-full bg-line/50" />
                <div className="h-4 w-2/3 animate-pulse rounded-full bg-line/50" />
              </div>
              <div className="flex gap-3">
                <div className="h-11 w-40 animate-pulse rounded-full bg-accent-blue/30" />
                <div className="h-11 w-32 animate-pulse rounded-full bg-line/60" />
              </div>
            </div>

            <div className="relative flex items-center justify-center p-8 sm:p-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(54,84,255,0.12),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(232,163,61,0.12),transparent_32%)]" />
              <div className="relative flex h-72 w-full max-w-sm items-center justify-center rounded-[2rem] border border-line bg-white/70 shadow-[0_18px_40px_-32px_rgba(16,20,46,0.35)]">
                <div className="absolute h-40 w-40 animate-spin rounded-full border-4 border-accent-blue/30 border-t-accent-blue" />
                <div className="absolute h-28 w-28 animate-pulse rounded-full border border-accent-gold/40 bg-accent-gold/10" />
                <div className="relative text-center">
                  <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-slate-light">
                    Loading enterprise experience
                  </p>
                  <p className="mt-3 font-display text-xl font-semibold text-ink">
                    Preparing the page
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}