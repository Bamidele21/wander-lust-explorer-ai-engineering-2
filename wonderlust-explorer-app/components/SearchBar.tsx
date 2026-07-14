type SearchBarProps = {
  value: string;
  onChange: (next: string) => void;
};

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <label className="flex w-full flex-col gap-1.5">
      <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--wl-text-muted)]">
        Search
      </span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by title"
        className="h-11 rounded-xl border border-[color:var(--wl-border)] bg-[color:var(--wl-surface)] px-3 text-sm text-[color:var(--wl-text)] outline-none transition placeholder:text-[color:var(--wl-text-muted)] focus:border-[color:var(--wl-accent)]"
      />
    </label>
  );
}
