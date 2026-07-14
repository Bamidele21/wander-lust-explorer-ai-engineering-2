"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useFavorites } from "@/components/AppShell";
import { experiences } from "@/lib/experiences";

export default function ExperienceDetailPage() {
  const params = useParams<{ id: string }>();
  const { isFavorite, toggleFavorite } = useFavorites();
  const experienceId = Number(params.id);
  const experience = experiences.find((item) => item.id === experienceId);

  useEffect(() => {
    if (!experience) {
      document.title = "Experience not found | Wonderlust Explorer";
      return;
    }
    document.title = `${experience.title} | Wonderlust Explorer`;
  }, [experience]);

  if (!experience) {
    return (
      <section className="flex w-full flex-1 flex-col items-center justify-center gap-4 rounded-2xl border border-[color:var(--wl-border)] bg-[color:var(--wl-surface)] p-8 text-center">
        <h1 className="text-2xl font-bold">Experience not found</h1>
        <p className="text-sm text-[color:var(--wl-text-muted)]">
          We could not find that itinerary. Browse the explorer instead.
        </p>
        <Link
          href="/experiences"
          className="rounded-full bg-[color:var(--wl-accent)] px-4 py-2 text-sm font-bold text-[color:var(--wl-accent-ink)]"
        >
          Back to explorer
        </Link>
      </section>
    );
  }

  const favorite = isFavorite(experience.id);

  return (
    <section className="flex w-full flex-1 flex-col gap-6">
      <Link href="/experiences" className="text-sm font-semibold text-[color:var(--wl-text-muted)]">
        ← Back to explorer
      </Link>

      <article className="overflow-hidden rounded-3xl border border-[color:var(--wl-border)] bg-[color:var(--wl-surface)] shadow-[0_28px_45px_-32px_rgba(17,17,17,0.45)]">
        <div className="relative h-64 w-full sm:h-80">
          <Image
            src={experience.imageUrl}
            alt={experience.title}
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>

        <div className="space-y-4 p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--wl-text-muted)]">
                {experience.category}
              </p>
              <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">{experience.title}</h1>
            </div>
            <button
              type="button"
              onClick={() => toggleFavorite(experience.id)}
              className="rounded-full border border-[color:var(--wl-border)] px-3 py-1.5 text-sm font-semibold"
            >
              {favorite ? "♥ Saved" : "♡ Save"}
            </button>
          </div>

          <p className="text-sm leading-7 text-[color:var(--wl-text-muted)]">{experience.description}</p>

          <div className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl bg-[color:var(--wl-muted)] p-3">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--wl-text-muted)]">Destination</p>
              <p className="mt-1 font-semibold">{experience.destination}</p>
            </div>
            <div className="rounded-xl bg-[color:var(--wl-muted)] p-3">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--wl-text-muted)]">Duration</p>
              <p className="mt-1 font-semibold">{experience.duration}</p>
            </div>
            <div className="rounded-xl bg-[color:var(--wl-muted)] p-3">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--wl-text-muted)]">Rating</p>
              <p className="mt-1 font-semibold">{experience.rating.toFixed(1)} / 5</p>
            </div>
            <div className="rounded-xl bg-[color:var(--wl-muted)] p-3">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--wl-text-muted)]">Price</p>
              <p className="mt-1 font-semibold">${experience.price}</p>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
