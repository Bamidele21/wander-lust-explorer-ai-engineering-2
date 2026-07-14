import Image from "next/image";
import Link from "next/link";
import type { Experience } from "@/types/experience";

type ExperienceCardProps = {
  experience: Experience;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
};

export default function ExperienceCard({
  experience,
  isFavorite,
  onToggleFavorite,
}: ExperienceCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-[color:var(--wl-border)] bg-[color:var(--wl-surface)] shadow-[0_20px_35px_-28px_rgba(17,17,17,0.45)]">
      <div className="relative h-44 w-full">
        <Image
          src={experience.imageUrl}
          alt={experience.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <button
          type="button"
          onClick={() => onToggleFavorite(experience.id)}
          className="absolute right-3 top-3 rounded-full border border-[color:var(--wl-border)] bg-[color:var(--wl-surface)]/90 px-2.5 py-1 text-sm font-semibold text-[color:var(--wl-text)] backdrop-blur"
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>

      <div className="space-y-3 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--wl-text-muted)]">
          {experience.category}
        </p>
        <h3 className="line-clamp-2 text-lg font-bold leading-snug">{experience.title}</h3>
        <p className="line-clamp-2 text-sm text-[color:var(--wl-text-muted)]">{experience.description}</p>

        <div className="flex items-center justify-between gap-2 text-sm text-[color:var(--wl-text-muted)]">
          <span className="min-w-0 truncate">{experience.destination}</span>
          <span className="shrink-0">{experience.rating.toFixed(1)} ★</span>
        </div>

        <div className="flex items-center justify-between pt-1">
          <p className="text-sm font-semibold">${experience.price}</p>
          <Link
            href={`/experiences/${experience.id}`}
            className="rounded-full bg-[color:var(--wl-accent)] px-3 py-1.5 text-xs font-bold text-[color:var(--wl-accent-ink)]"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
