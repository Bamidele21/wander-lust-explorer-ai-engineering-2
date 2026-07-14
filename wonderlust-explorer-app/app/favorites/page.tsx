"use client";

import Link from "next/link";
import ExperienceCard from "@/components/ExperienceCard";
import { useFavorites } from "@/components/AppShell";
import { experiences } from "@/lib/experiences";

export default function FavoritesPage() {
  const { favoriteIds, isFavorite, toggleFavorite } = useFavorites();
  const favoriteExperiences = experiences.filter((experience) => favoriteIds.includes(experience.id));

  return (
    <section className="flex w-full flex-1 flex-col gap-5">
      <header className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight">Your Favorites</h1>
        <p className="text-sm text-[color:var(--wl-text-muted)]">
          {favoriteExperiences.length} saved {favoriteExperiences.length === 1 ? "experience" : "experiences"}
        </p>
      </header>

      {favoriteExperiences.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {favoriteExperiences.map((experience) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              isFavorite={isFavorite(experience.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-4 rounded-2xl border border-dashed border-[color:var(--wl-border)] bg-[color:var(--wl-surface)] px-4 py-12 text-center">
          <p className="text-sm text-[color:var(--wl-text-muted)]">
            You have not saved any experiences yet.
          </p>
          <Link
            href="/experiences"
            className="inline-flex rounded-full bg-[color:var(--wl-accent)] px-4 py-2 text-sm font-bold text-[color:var(--wl-accent-ink)]"
          >
            Explore experiences
          </Link>
        </div>
      )}
    </section>
  );
}
