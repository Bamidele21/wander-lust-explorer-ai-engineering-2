"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ExperienceCard from "@/components/ExperienceCard";
import FilterBar from "@/components/FilterBar";
import SearchBar from "@/components/SearchBar";
import { useFavorites } from "@/components/AppShell";
import { destinationOptions, experiences } from "@/lib/experiences";
import { useExperienceFilters } from "@/hooks/useExperienceFilters";
import { EXPERIENCE_CATEGORIES, type ExperienceCategory } from "@/types/experience";

function parseCategory(value: string | null): ExperienceCategory | "" {
  if (!value) {
    return "";
  }

  if (EXPERIENCE_CATEGORIES.includes(value as ExperienceCategory)) {
    return value as ExperienceCategory;
  }

  return "";
}

export default function ExperiencesContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { isFavorite, toggleFavorite } = useFavorites();

  const searchTerm = searchParams.get("search") ?? "";
  const category: ExperienceCategory | "" = parseCategory(searchParams.get("category"));
  const destination = searchParams.get("destination") ?? "";

  const filteredExperiences = useExperienceFilters(experiences, {
    searchTerm,
    category,
    destination,
  });

  const resultLabel = useMemo(() => {
    if (!filteredExperiences.length) {
      return "No results found";
    }
    return `${filteredExperiences.length} experiences`;
  }, [filteredExperiences.length]);

  function updateParams(next: { search?: string; category?: string; destination?: string }) {
    const params = new URLSearchParams(searchParams.toString());

    if (next.search !== undefined) {
      const value = next.search.trim();
      if (value) {
        params.set("search", value);
      } else {
        params.delete("search");
      }
    }

    if (next.category !== undefined) {
      if (next.category) {
        params.set("category", next.category);
      } else {
        params.delete("category");
      }
    }

    if (next.destination !== undefined) {
      const value = next.destination.trim();
      if (value) {
        params.set("destination", value);
      } else {
        params.delete("destination");
      }
    }

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return (
    <section className="flex w-full flex-1 flex-col gap-5">
      <header className="space-y-2">
        <h1 className="text-[1.72rem] font-extrabold tracking-tight sm:text-3xl">Explore Experiences</h1>
        <p className="text-sm text-[color:var(--wl-text-muted)]">
          Search by title and combine category + destination filters.
        </p>
      </header>

      <div className="space-y-3 rounded-2xl border border-[color:var(--wl-border)] bg-[color:var(--wl-surface)] p-4 sm:p-5">
        <SearchBar
          value={searchTerm}
          onChange={(value) => {
            updateParams({ search: value });
          }}
        />
        <FilterBar
          category={category}
          destination={destination}
          destinationOptions={destinationOptions}
          onCategoryChange={(value) => {
            updateParams({ category: value });
          }}
          onDestinationChange={(value) => {
            updateParams({ destination: value });
          }}
        />
      </div>

      <p className="text-sm font-medium text-[color:var(--wl-text-muted)]">{resultLabel}</p>

      {filteredExperiences.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredExperiences.map((experience) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              isFavorite={isFavorite(experience.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[color:var(--wl-border)] bg-[color:var(--wl-surface)] px-4 py-12 text-center text-sm text-[color:var(--wl-text-muted)]">
          No results found. Try adjusting your filters.
        </div>
      )}
    </section>
  );
}
