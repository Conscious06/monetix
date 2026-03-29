import Link from "next/link";

const screenshots = [
  {
    eyebrow: "Memory Ticket",
    title: "Morning light in Kadikoy",
    caption: "Converted from a casual photo into a keepsake you can hold onto.",
    accent: "from-amber-200/30 via-orange-100/10 to-transparent",
  },
  {
    eyebrow: "Cinematic Archive",
    title: "A quiet table after dinner",
    caption: "A soft, filmic presentation designed for moments that deserve weight.",
    accent: "from-sky-200/30 via-cyan-100/10 to-transparent",
  },
];

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      <section className="relative flex min-h-screen items-center justify-center px-6 py-16">
        <div className="absolute inset-0">
          <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-400/10 blur-3xl" />
          <div className="absolute bottom-16 left-10 h-48 w-48 rounded-full bg-indigo-300/10 blur-3xl" />
          <div className="absolute right-10 top-1/3 h-56 w-56 rounded-full bg-white/5 blur-3xl" />
        </div>

        <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-12 text-center">
          <div className="max-w-3xl space-y-6">
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.28em] text-slate-300">
              Monetix
            </span>
            <h1 className="font-[var(--font-serif)] text-5xl font-medium tracking-[-0.04em] text-white sm:text-6xl md:text-7xl lg:text-8xl">
              Collect moments, not photos.
            </h1>
            <p className="mx-auto max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              Turn everyday moments into cinematic memories.
            </p>
            <div className="flex justify-center pt-2">
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white px-6 py-3 text-sm font-medium text-slate-900 shadow-2xl shadow-white/10">
                Coming soon on the App Store
              </span>
            </div>
          </div>

          <div className="w-full max-w-4xl px-2">
            <div className="relative mx-auto overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-4 shadow-[0_40px_120px_rgba(15,23,42,0.55)] backdrop-blur">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
              <div className="overflow-hidden rounded-[24px] border border-white/10 bg-slate-950/80">
                <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                </div>
                <div className="grid gap-10 px-6 py-10 md:grid-cols-[1.15fr_0.85fr] md:px-10 md:py-12">
                  <div className="space-y-8 text-left">
                    <div className="space-y-3">
                      <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                        Shared Memory
                      </p>
                      <h2 className="font-[var(--font-serif)] text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl">
                        A beautiful record of an ordinary day.
                      </h2>
                    </div>
                    <p className="max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
                      Designed like a keepsake, not a camera roll. Monetix gives
                      each photo a quieter, more intentional place to live.
                    </p>
                    <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.22em] text-slate-400">
                      <span className="rounded-full border border-white/10 px-3 py-2">
                        Ticket Format
                      </span>
                      <span className="rounded-full border border-white/10 px-3 py-2">
                        Private by Design
                      </span>
                    </div>
                  </div>

                  <div className="relative min-h-[320px] rounded-[28px] border border-white/10 bg-gradient-to-b from-slate-800 to-slate-950 p-5">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.22),transparent_42%)]" />
                    <div className="relative flex h-full flex-col justify-between rounded-[22px] border border-white/10 bg-gradient-to-b from-white/[0.08] to-transparent p-5">
                      <div className="space-y-2">
                        <p className="text-xs uppercase tracking-[0.28em] text-slate-300">
                          Ticket No. 014
                        </p>
                        <p className="font-[var(--font-serif)] text-2xl text-white">
                          Sunset at the ferry
                        </p>
                      </div>
                      <div className="overflow-hidden rounded-[18px] border border-white/10 bg-gradient-to-br from-slate-200/30 via-amber-100/10 to-sky-200/20 p-3">
                        <div className="aspect-[4/5] rounded-[14px] bg-[linear-gradient(180deg,rgba(250,204,21,0.55),rgba(30,41,59,0.82))]" />
                      </div>
                      <div className="flex items-center justify-between text-sm text-slate-300">
                        <span>Istanbul</span>
                        <span>08:12 PM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-t border-white/10 px-6 py-24 sm:py-28">
        <div className="mx-auto grid w-full max-w-6xl gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="max-w-xl space-y-6">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
              Product
            </p>
            <h2 className="font-[var(--font-serif)] text-4xl font-medium tracking-[-0.03em] text-white sm:text-5xl">
              Monetix transforms your photos into collectible memory tickets.
            </h2>
            <p className="text-base leading-8 text-slate-300">
              Built for the photos that mean more than a swipe. Capture, frame,
              and revisit the texture of a moment with a format that feels
              personal and lasting.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {screenshots.map((shot) => (
              <article
                key={shot.title}
                className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04] p-4 shadow-[0_24px_80px_rgba(15,23,42,0.4)] backdrop-blur transition-transform duration-500 hover:-translate-y-1"
              >
                <div
                  className={`absolute inset-x-6 top-0 h-40 rounded-full bg-gradient-to-b ${shot.accent} blur-3xl`}
                />
                <div className="relative space-y-4">
                  <div className="rounded-[26px] border border-white/10 bg-slate-950/90 p-3">
                    <div className="rounded-[22px] border border-white/10 bg-gradient-to-b from-white/[0.08] to-transparent p-4">
                      <div className="mb-4 aspect-[9/16] rounded-[18px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(15,23,42,0.8))]" />
                      <div className="space-y-2">
                        <p className="text-[11px] uppercase tracking-[0.28em] text-slate-400">
                          {shot.eyebrow}
                        </p>
                        <p className="font-[var(--font-serif)] text-2xl text-white">
                          {shot.title}
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm leading-7 text-slate-300">
                    {shot.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-10">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 text-sm text-slate-400 sm:flex-row">
          <p>Monetix</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="transition-colors duration-200 hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors duration-200 hover:text-white"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
