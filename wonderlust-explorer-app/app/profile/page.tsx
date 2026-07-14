"use client";

import Link from "next/link";
import { useFavorites } from "@/components/AppShell";

export default function ProfilePage() {
  const { favoriteIds } = useFavorites();

  return (
    <section className="flex w-full flex-1 flex-col gap-6">
      <h1 className="text-3xl font-extrabold tracking-tight">Profile</h1>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <article className="rounded-2xl border border-[color:var(--wl-border)] bg-[color:var(--wl-surface)] p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--wl-text-muted)]">
            Traveler
          </p>
          <h2 className="mt-2 text-2xl font-bold">Bamidele Ogunseye</h2>
          <p className="mt-1 text-sm text-[color:var(--wl-text-muted)]">bambam@mindyabusiness.com</p>
          <p className="mt-4 text-sm leading-7 text-[color:var(--wl-text-muted)]">
            I'm an avid traveler and enthusiastic troublemaker who loves getting into fights at the local waffle houses.
            Currently planning the next two destination Flights and the next two Fights.
          </p>
        </article>

        <article className="rounded-2xl border border-[color:var(--wl-border)] bg-[color:var(--wl-surface)] p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--wl-text-muted)]">
            Saved Favorites
          </p>
          <p className="mt-2 text-4xl font-extrabold">{favoriteIds.length}</p>
          <p className="mt-2 text-sm text-[color:var(--wl-text-muted)]">
            Experiences currently in your shortlist.
          </p>
          <Link
            href="/favorites"
            className="mt-5 inline-flex rounded-full bg-[color:var(--wl-accent)] px-4 py-2 text-sm font-bold text-[color:var(--wl-accent-ink)]"
          >
            View favorites
          </Link>
        </article>
      </div>
    </section>
  );
}
