import { Suspense } from "react";
import ExperiencesContent from "./ExperiencesContent";

export default function ExperiencesPage() {
  return (
    <Suspense
      fallback={
        <section className="flex w-full flex-1 items-center justify-center rounded-2xl border border-[color:var(--wl-border)] bg-[color:var(--wl-surface)] p-8 text-sm text-[color:var(--wl-text-muted)]">
          Loading experiences...
        </section>
      }
    >
      <ExperiencesContent />
    </Suspense>
  );
}
