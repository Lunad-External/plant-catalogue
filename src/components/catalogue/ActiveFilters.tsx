"use client";

/**
 * Renders: Removable chips summarizing currently active filters.
 * Receives: `filters` and individual removal callbacks + `onClearAll`.
 * Calls: Removal handlers when a user dismisses a chip.
 * State: Stateless.
 */

import { FilterState, PlantCategory } from "@/types/plant";

interface ActiveFiltersProps {
  filters: FilterState;
  onRemoveEnvironment: () => void;
  onRemoveCategory: (category: PlantCategory) => void;
  onRemoveAvailability: () => void;
  onClearAll: () => void;
}

const AVAILABILITY_LABELS: Record<string, string> = {
  "in-stock": "In stock",
  "low-stock": "Low stock",
  "out-of-stock": "Out of stock",
};

export function ActiveFilters({
  filters,
  onRemoveEnvironment,
  onRemoveCategory,
  onRemoveAvailability,
  onClearAll,
}: ActiveFiltersProps) {
  const hasAny =
    filters.environment !== "all" ||
    filters.categories.length > 0 ||
    filters.availability !== "all";

  if (!hasAny) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 pt-3">
      {filters.environment !== "all" && (
        <button
          type="button"
          onClick={onRemoveEnvironment}
          className="inline-flex items-center gap-1.5 rounded border border-[#e6e4dd] bg-white px-2.5 py-1 text-xs text-[#2a422c] hover:border-[#2a422c]"
        >
          <span>
            {filters.environment === "indoor" ? "Indoor" : "Outdoor"}
          </span>
          <span aria-hidden="true">×</span>
        </button>
      )}

      {filters.categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onRemoveCategory(category)}
          className="inline-flex items-center gap-1.5 rounded border border-[#e6e4dd] bg-white px-2.5 py-1 text-xs text-[#2a422c] hover:border-[#2a422c]"
        >
          <span>{category}</span>
          <span aria-hidden="true">×</span>
        </button>
      ))}

      {filters.availability !== "all" && (
        <button
          type="button"
          onClick={onRemoveAvailability}
          className="inline-flex items-center gap-1.5 rounded border border-[#e6e4dd] bg-white px-2.5 py-1 text-xs text-[#2a422c] hover:border-[#2a422c]"
        >
          <span>{AVAILABILITY_LABELS[filters.availability]}</span>
          <span aria-hidden="true">×</span>
        </button>
      )}

      <button
        type="button"
        onClick={onClearAll}
        className="text-xs font-medium text-[#b5563a] underline underline-offset-2 hover:text-[#2a422c]"
      >
        Clear all
      </button>
    </div>
  );
}
