import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <section className="flex w-full flex-1 items-center py-1 sm:py-8">
      <div className="grid w-full gap-5 rounded-3xl border border-[color:var(--wl-border)] bg-[color:var(--wl-surface)] p-4 shadow-[0_20px_45px_-28px_rgba(17,17,17,0.35)] sm:gap-8 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-5">
          <p className="inline-flex rounded-full bg-[color:var(--wl-muted)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--wl-text-muted)]">
            Curated experiences
          </p>
          <h1 className="max-w-xl text-[1.72rem] font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Find your next unforgettable trip in minutes.
          </h1>
          <p className="max-w-2xl text-sm leading-7 text-[color:var(--wl-text-muted)] sm:text-base">
            Browse travel experiences from food walks and culture tours to outdoor adventures.
            Explore by destination, compare options, and save your favorites.
          </p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <Link
              href="/experiences"
              className="inline-flex items-center justify-center rounded-full bg-[color:var(--wl-accent)] px-5 py-3 text-sm font-bold text-[color:var(--wl-accent-ink)] transition hover:brightness-95"
            >
              Start exploring
            </Link>
            <Link
              href="/favorites"
              className="inline-flex items-center justify-center rounded-full border border-[color:var(--wl-border)] px-5 py-3 text-sm font-semibold text-[color:var(--wl-text)] transition hover:bg-[color:var(--wl-muted)]"
            >
              View saved picks
            </Link>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[color:var(--wl-border)] bg-[linear-gradient(165deg,#ffffff_0%,#f2f8f6_100%)]">
          <div className="relative h-48 w-full sm:h-56">
            <Image
              src="https://picsum.photos/seed/home-hero-travel-coast/1200/800"
              alt="Scenic coastal destination"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
          </div>

          <div className="p-5 sm:p-6">
          <h2 className="text-lg font-bold">Ready-to-filter destinations</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[color:var(--wl-text-muted)]">
            <li>Bangkok, Thailand - Street Food Discovery</li>
            <li>Lisbon, Portugal - Coastal Culture Walk</li>
            <li>Dubrovnik, Croatia - Adriatic Sailing Day</li>
            <li>Kyoto, Japan - Tea and Temple Journey</li>
          </ul>
         
          </div>
        </div>
      </div>
    </section>
  );
}
