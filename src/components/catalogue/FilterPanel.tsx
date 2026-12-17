"use client";

/**
 * Renders: Three combinable filter groups (environment, category, availability) + active count + Clear all.
 * Receives: `filters`, `activeCount`, and change/clear handlers.
 * Calls: `onEnvironmentChange`, `onToggleCategory`, `onAvailabilityChange`, `onClearAll`.
 * State: Stateless; controlled by CatalogueClient.
 */

import {
  AvailabilityStatus,
  EnvironmentType,
  FilterState,
  PlantCategory,
} from "@/types/plant";
import { AVAILABILITY_OPTIONS, PLANT_CATEGORIES } from "@/data/plants";

interface FilterPanelProps {
  filters: FilterState;
  activeCount: number;
  onEnvironmentChange: (env: EnvironmentType | "all") => void;
  onToggleCategory: (category: PlantCategory) => void;
  onAvailabilityChange: (status: AvailabilityStatus | "all") => void;
  onClearAll: () => void;
}

const ENVIRONMENTS: Array<{ value: EnvironmentType | "all"; label: string }> = [
  { value: "all", label: "All" },
  { value: "indoor", label: "Indoor" },
  { value: "outdoor", label: "Outdoor" },
];

export function FilterPanel({
  filters,
  activeCount,
  onEnvironmentChange,
  onToggleCategory,
  onAvailabilityChange,
  onClearAll,
}: FilterPanelProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-[#e6e4dd] pb-3">
        <div className="flex items-center gap-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#2a422c] -mr-[0.05em]">
            Filters
          </h2>
          {activeCount > 0 && (
            <span className="rounded bg-[#2a422c] px-1.5 py-0.5 text-[11px] font-medium text-[#faf9f4]">
              {activeCount}
            </span>
          )}
        </div>

        {(activeCount > 0 || filters.query.trim() !== "") && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-xs font-medium text-[#b5563a] underline underline-offset-2 hover:text-[#2a422c]"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Group 1: Indoor / Outdoor */}
      <fieldset>
        <legend className="text-xs font-semibold uppercase tracking-wider text-[#2a422c] -mr-[0.05em]">
          Placement
        </legend>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {ENVIRONMENTS.map((item) => {
            const active = filters.environment === item.value;
            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={active}
                onClick={() => onEnvironmentChange(item.value)}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors duration-150 ease-out ${
                  active
                    ? "border-[#2a422c] bg-[#2a422c] text-[#faf9f4]"
                    : "border-[#e6e4dd] bg-white text-[#4a4a44] hover:border-[#2a422c] hover:text-[#2a422c]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Group 2: Category (multi-select checkboxes) */}
      <fieldset>
        <legend className="text-xs font-semibold uppercase tracking-wider text-[#2a422c] -mr-[0.05em]">
          Category
        </legend>
        <div className="mt-2.5 space-y-2">
          {PLANT_CATEGORIES.map((category) => {
            const checked = filters.categories.includes(category);
            return (
              <label
                key={category}
                className="flex cursor-pointer items-center gap-2.5 text-sm text-[#4a4a44] hover:text-[#2a422c]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleCategory(category)}
                  className="h-4 w-4 rounded border-[#e6e4dd] accent-[#2a422c]"
                />
                <span>{category}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Group 3: Availability */}
      <fieldset>
        <legend className="text-xs font-semibold uppercase tracking-wider text-[#2a422c] -mr-[0.05em]">
          Availability
        </legend>
        <div className="mt-2.5 space-y-2">
          <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#4a4a44] hover:text-[#2a422c]">
            <input
              type="radio"
              name="availability-filter"
              checked={filters.availability === "all"}
              onChange={() => onAvailabilityChange("all")}
              className="h-4 w-4 border-[#e6e4dd] accent-[#2a422c]"
            />
            <span>All stock</span>
          </label>
          {AVAILABILITY_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-2.5 text-sm text-[#4a4a44] hover:text-[#2a422c]"
            >
              <input
                type="radio"
                name="availability-filter"
                checked={filters.availability === option.value}
                onChange={() => onAvailabilityChange(option.value)}
                className="h-4 w-4 border-[#e6e4dd] accent-[#2a422c]"
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
