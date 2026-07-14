import { EXPERIENCE_CATEGORIES, type ExperienceCategory } from "@/types/experience";

type FilterBarProps = {
  category: ExperienceCategory | "";
  destination: string;
  destinationOptions: string[];
  onCategoryChange: (value: ExperienceCategory | "") => void;
  onDestinationChange: (value: string) => void;
};

export default function FilterBar({
  category,
  destination,
  destinationOptions,
  onCategoryChange,
  onDestinationChange,
}: FilterBarProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--wl-text-muted)]">
          Category
        </span>
        <select
          value={category}
          onChange={(event) => onCategoryChange(event.target.value as ExperienceCategory | "")}
          className="h-11 rounded-xl border border-[color:var(--wl-border)] bg-[color:var(--wl-surface)] px-3 text-sm outline-none transition focus:border-[color:var(--wl-accent)]"
        >
          <option value="">All categories</option>
          {EXPERIENCE_CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--wl-text-muted)]">
          Destination
        </span>
        <select
          value={destination}
          onChange={(event) => onDestinationChange(event.target.value)}
          className="h-11 rounded-xl border border-[color:var(--wl-border)] bg-[color:var(--wl-surface)] px-3 text-sm outline-none transition focus:border-[color:var(--wl-accent)]"
        >
          <option value="">All destinations</option>
          {destinationOptions.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
