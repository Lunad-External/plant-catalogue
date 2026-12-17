"use client";

/**
 * Renders: Empty search/filter state with a clear-all action.
 * Receives: `query` and `onClearFilters`.
 * Calls: `onClearFilters` when button is clicked.
 * State: Stateless.
 */

interface EmptyStateProps {
  query: string;
  onClearFilters: () => void;
}

export function EmptyState({ query, onClearFilters }: EmptyStateProps) {
  return (
    <div className="rounded-lg border border-[#e6e4dd] bg-white px-6 py-12 text-left">
      <h2 className="text-base font-semibold text-[#2a422c]">
        No matching plants
      </h2>
      <p className="mt-2 max-w-[65ch] text-sm text-[#4a4a44]">
        {query.trim()
          ? `Nothing in the catalogue matched "${query.trim()}" with your current filters.`
          : "No plants match the selected combination of filters."}
      </p>
      <button
        type="button"
        onClick={onClearFilters}
        className="mt-5 rounded-md border border-[#2a422c] bg-[#2a422c] px-4 py-2 text-xs font-medium text-[#faf9f4] transition-colors duration-150 ease-out hover:bg-[#3f6b45]"
      >
        Clear all filters
      </button>
    </div>
  );
}
