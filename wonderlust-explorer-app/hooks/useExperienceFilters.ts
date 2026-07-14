import { useMemo } from "react";
import type { Experience, ExperienceCategory } from "@/types/experience";

type FilterState = {
  searchTerm: string;
  category: ExperienceCategory | "";
  destination: string;
};

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function useExperienceFilters(
  source: Experience[],
  { searchTerm, category, destination }: FilterState
) {
  return useMemo(() => {
    const titleMatcher = searchTerm.trim()
      ? new RegExp(escapeRegex(searchTerm.trim()), "i")
      : null;

    const normalizedDestination = destination.trim().toLowerCase();

    return source.filter((experience) => {
      const titleMatches = titleMatcher ? titleMatcher.test(experience.title) : true;
      const categoryMatches = category ? experience.category === category : true;
      const destinationMatches = normalizedDestination
        ? experience.destination.toLowerCase().includes(normalizedDestination)
        : true;

      return titleMatches && categoryMatches && destinationMatches;
    });
  }, [source, searchTerm, category, destination]);
}
