"use client";

/**
 * Renders: Accessible search input for filtering by common or scientific plant name.
 * Receives: `value`, `onChange`, `onClear`.
 * Calls: `onChange` on input change and `onClear` when clear button is clicked.
 * State: Stateless; controlled by CatalogueClient.
 */

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
}

export function SearchBar({ value, onChange, onClear }: SearchBarProps) {
  return (
    <div className="relative flex-1">
      <label htmlFor="catalogue-search" className="sr-only">
        Search plants by name or scientific name
      </label>
      <svg
        className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#4a4a44]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <input
        id="catalogue-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by plant or botanical name…"
        className="w-full rounded-md border border-[#e6e4dd] bg-white py-2 pr-9 pl-9 text-sm text-[#2a422c] placeholder:text-[#8c8c82] focus:border-[#2a422c] focus:ring-2 focus:ring-[#2a422c]/15 focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear search"
          className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#4a4a44] hover:text-[#2a422c]"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}
