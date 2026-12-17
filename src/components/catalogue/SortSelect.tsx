"use client";

/**
 * Renders: Accessible sort dropdown for plant name and INR price ordering.
 * Receives: `value` (SortOption) and `onChange`.
 * Calls: `onChange` with the newly selected SortOption.
 * State: Stateless.
 */

import { SortOption } from "@/types/plant";

interface SortSelectProps {
  value: SortOption;
  onChange: (sort: SortOption) => void;
}

export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <div className="flex items-center gap-2">
      <label
        htmlFor="catalogue-sort"
        className="text-xs font-medium uppercase tracking-wider text-[#4a4a44] -mr-[0.05em]"
      >
        Sort
      </label>
      <select
        id="catalogue-sort"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="rounded-md border border-[#e6e4dd] bg-white px-3 py-2 text-sm text-[#2a422c] focus:border-[#2a422c] focus:ring-2 focus:ring-[#2a422c]/15 focus:outline-none"
      >
        <option value="name-asc">Name: A to Z</option>
        <option value="name-desc">Name: Z to A</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>
    </div>
  );
}
