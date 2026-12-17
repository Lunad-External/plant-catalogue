"use client";

/**
 * Renders: Full interactive catalogue (sticky mobile search, sidebar/bottom-sheet filters, sort, grid, enquiry modal).
 * Receives: `plants` from the Server Component `app/page.tsx`.
 * Calls: filterPlants() and sortPlants() inside useMemo; useDebounce() for ~200ms search delay.
 * State: Search query, three filter groups, sort option, mobile filter sheet visibility, and enquiry modal state.
 */

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AvailabilityStatus,
  EnvironmentType,
  FilterState,
  Plant,
  PlantCategory,
  SortOption,
} from "@/types/plant";
import { useDebounce } from "@/hooks/useDebounce";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { countActiveFilters, filterPlants } from "@/lib/filter";
import { sortPlants } from "@/lib/sort";
import { SearchBar } from "@/components/catalogue/SearchBar";
import { FilterPanel } from "@/components/catalogue/FilterPanel";
import { ActiveFilters } from "@/components/catalogue/ActiveFilters";
import { SortSelect } from "@/components/catalogue/SortSelect";
import { PlantGrid } from "@/components/catalogue/PlantGrid";
import { EmptyState } from "@/components/catalogue/EmptyState";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";

interface CatalogueClientProps {
  plants: Plant[];
}

export function CatalogueClient({ plants }: CatalogueClientProps) {
  const [query, setQuery] = useState("");
  const [environment, setEnvironment] = useState<EnvironmentType | "all">("all");
  const [categories, setCategories] = useState<PlantCategory[]>([]);
  const [availability, setAvailability] = useState<AvailabilityStatus | "all">(
    "all"
  );
  const [sortBy, setSortBy] = useState<SortOption>("name-asc");

  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [enquiryPlant, setEnquiryPlant] = useState<Plant | null>(null);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);

  useLockBodyScroll(isMobileFiltersOpen);

  const debouncedQuery = useDebounce(query, 200);

  const filterState: FilterState = useMemo(
    () => ({
      query: debouncedQuery,
      environment,
      categories,
      availability,
    }),
    [debouncedQuery, environment, categories, availability]
  );

  const activeCount = useMemo(() => countActiveFilters(filterState), [filterState]);

  const visiblePlants = useMemo(() => {
    const filtered = filterPlants(plants, filterState);
    return sortPlants(filtered, sortBy);
  }, [plants, filterState, sortBy]);

  function handleToggleCategory(category: PlantCategory) {
    setCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
  }

  function handleClearAll() {
    setQuery("");
    setEnvironment("all");
    setCategories([]);
    setAvailability("all");
  }

  function handleOpenEnquiry(plant: Plant) {
    setEnquiryPlant(plant);
    setIsEnquiryOpen(true);
  }

  const quickBrowseItems: Array<{
    id: string;
    label: string;
    image: string;
    isActive: boolean;
    onClick: () => void;
  }> = [
    {
      id: "all",
      label: "All Plants",
      image: "/plants/monstera-deliciosa.jpg",
      isActive: environment === "all" && categories.length === 0,
      onClick: () => {
        setEnvironment("all");
        setCategories([]);
      },
    },
    {
      id: "indoor",
      label: "Indoor",
      image: "/plants/fiddle-leaf-fig.jpg",
      isActive: environment === "indoor" && categories.length === 0,
      onClick: () => {
        setEnvironment("indoor");
        setCategories([]);
      },
    },
    {
      id: "outdoor",
      label: "Outdoor",
      image: "/plants/olive-tree.jpg",
      isActive: environment === "outdoor" && categories.length === 0,
      onClick: () => {
        setEnvironment("outdoor");
        setCategories([]);
      },
    },
    {
      id: "Tropical",
      label: "Tropical",
      image: "/plants/golden-pothos.jpg",
      isActive: categories.length === 1 && categories[0] === "Tropical",
      onClick: () => {
        setEnvironment("all");
        setCategories(["Tropical"]);
      },
    },
    {
      id: "Succulent",
      label: "Succulent",
      image: "/plants/jade-plant.jpg",
      isActive: categories.length === 1 && categories[0] === "Succulent",
      onClick: () => {
        setEnvironment("all");
        setCategories(["Succulent"]);
      },
    },
    {
      id: "Flowering",
      label: "Flowering",
      image: "/plants/peace-lily.jpg",
      isActive: categories.length === 1 && categories[0] === "Flowering",
      onClick: () => {
        setEnvironment("all");
        setCategories(["Flowering"]);
      },
    },
    {
      id: "Palm & Fern",
      label: "Palm & Fern",
      image: "/plants/areca-palm.jpg",
      isActive: categories.length === 1 && categories[0] === "Palm & Fern",
      onClick: () => {
        setEnvironment("all");
        setCategories(["Palm & Fern"]);
      },
    },
    {
      id: "Tree & Shrub",
      label: "Tree & Shrub",
      image: "/plants/bird-of-paradise.jpg",
      isActive: categories.length === 1 && categories[0] === "Tree & Shrub",
      onClick: () => {
        setEnvironment("all");
        setCategories(["Tree & Shrub"]);
      },
    },
    {
      id: "Herb",
      label: "Herb",
      image: "/plants/lavender.jpg",
      isActive: categories.length === 1 && categories[0] === "Herb",
      onClick: () => {
        setEnvironment("all");
        setCategories(["Herb"]);
      },
    },
  ];

  function handleQuickBrowse(action: () => void) {
    action();
    document
      .getElementById("catalogue-controls")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  const heroSlides = useMemo(() => {
    const featuredSlugs = [
      "monstera-deliciosa",
      "fiddle-leaf-fig",
      "mediterranean-olive-tree",
    ];
    return featuredSlugs
      .map((slug) => plants.find((p) => p.slug === slug))
      .filter((p): p is Plant => Boolean(p));
  }, [plants]);

  function handlePrevSlide() {
    setHeroSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  }

  function handleNextSlide() {
    setHeroSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
  }

  return (
    <div className="w-full">
      {/* Circular Category & Placement Strip */}
      <section
        aria-label="Browse by placement or category"
        className="mx-auto max-w-7xl px-4 pt-6 pb-4 sm:px-6 lg:px-8"
      >
        <div className="flex gap-4 overflow-x-auto pb-2 lg:justify-between">
          {quickBrowseItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleQuickBrowse(item.onClick)}
              className="group flex shrink-0 flex-col items-center gap-2 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2a422c]"
            >
              <div
                className={`relative h-16 w-16 overflow-hidden rounded-full border-2 bg-[#f2f0e8] transition-transform duration-150 ease-out group-hover:-translate-y-0.5 sm:h-20 sm:w-20 ${
                  item.isActive
                    ? "border-[#2a422c]"
                    : "border-[#e6e4dd] group-hover:border-[#3f6b45]"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <span
                className={`text-xs ${
                  item.isActive
                    ? "font-semibold text-[#2a422c] underline underline-offset-4"
                    : "font-medium text-[#4a4a44] group-hover:text-[#2a422c]"
                }`}
              >
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Full-Width Split Hero Slider (solid #faf9f4 behind text for 100% readability) */}
      <section
        aria-label="Featured nursery plants"
        className="relative w-full overflow-hidden border-b border-[#e6e4dd] bg-[#faf9f4]"
      >
        <div
          className="flex transition-transform duration-200 ease-out"
          style={{ transform: `translateX(-${heroSlide * 100}%)` }}
        >
          {heroSlides.map((slide, index) => (
            <div key={slide.id} className="w-full shrink-0">
              <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 py-8 sm:gap-8 sm:px-10 sm:py-10 lg:grid-cols-12 lg:px-14 lg:py-12">
                <div className="order-2 lg:order-1 lg:col-span-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#355e3b]">
                    {slide.category} · {slide.environment === "indoor" ? "Indoor" : "Outdoor"} ·{" "}
                    {slide.priceOnRequest ? "Price on request" : `₹${slide.price}`}
                  </p>

                  <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-[#1e3320] sm:text-4xl lg:text-5xl">
                    {slide.name}
                  </h1>

                  <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-[#2f332e] sm:text-base">
                    {slide.shortDescription}
                  </p>

                  <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                    <Link
                      href={`/plants/${slide.slug}`}
                      className="rounded-full bg-[#1e3320] px-6 py-2.5 text-center text-sm font-semibold text-[#faf9f4] transition-colors duration-150 ease-out hover:bg-[#355e3b]"
                    >
                      View plant
                    </Link>
                    <a
                      href="#catalogue-controls"
                      className="rounded-full border border-[#1e3320] bg-white px-6 py-2.5 text-center text-sm font-semibold text-[#1e3320] transition-colors duration-150 ease-out hover:bg-[#1e3320] hover:text-[#faf9f4]"
                    >
                      Shop stocklist
                    </a>
                  </div>
                </div>

                <div className="relative order-1 h-[220px] w-full overflow-hidden rounded-2xl bg-[#f2f0e8] sm:h-[340px] lg:order-2 lg:col-span-7 lg:h-[420px]">
                  <Image
                    src={slide.image}
                    alt={`${slide.name} (${slide.scientificName})`}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Prev / Next Controls */}
        <button
          type="button"
          onClick={handlePrevSlide}
          aria-label="Previous featured plant"
          className="absolute top-32 left-2 z-20 -translate-y-1/2 rounded-full border border-[#e6e4dd] bg-white p-2 text-[#1e3320] hover:border-[#1e3320] sm:top-48 sm:left-4 sm:p-2.5 lg:top-1/2"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <button
          type="button"
          onClick={handleNextSlide}
          aria-label="Next featured plant"
          className="absolute top-32 right-2 z-20 -translate-y-1/2 rounded-full border border-[#e6e4dd] bg-white p-2 text-[#1e3320] hover:border-[#1e3320] sm:top-48 sm:right-4 sm:p-2.5 lg:top-1/2"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>

        {/* Pill Slide Tabs */}
        <div className="mx-auto flex w-fit items-center gap-1.5 pb-6">
          {heroSlides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setHeroSlide(index)}
              aria-label={`Show ${slide.name}`}
              aria-current={heroSlide === index ? "true" : undefined}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out ${
                heroSlide === index
                  ? "border-[#1e3320] bg-[#1e3320] text-[#faf9f4]"
                  : "border-[#e6e4dd] bg-white text-[#2f332e] hover:border-[#1e3320]"
              }`}
            >
              <span className="hidden sm:inline">{slide.name}</span>
              <span className="sm:hidden">{index + 1}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Catalogue Section Divider & Heading */}
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 border-b border-[#e6e4dd] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3f6b45] -mr-[0.05em]">
              Complete Stocklist
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#2a422c]">
              Browse All Plants
            </h2>
          </div>
          <p className="text-xs text-[#4a4a44]">
            {plants.length} indoor &amp; outdoor varieties · Filter by placement, category, or stock
          </p>
        </div>

        <div
          id="catalogue-controls"
          className="flex flex-col gap-8 lg:flex-row lg:items-start"
        >
        {/* Desktop Sidebar Filters */}
        <aside
          aria-label="Plant filters"
          className="hidden lg:block lg:w-60 lg:shrink-0"
        >
          <div className="rounded-lg border border-[#e6e4dd] bg-white p-5">
            <FilterPanel
              filters={{ query, environment, categories, availability }}
              activeCount={activeCount}
              onEnvironmentChange={setEnvironment}
              onToggleCategory={handleToggleCategory}
              onAvailabilityChange={setAvailability}
              onClearAll={handleClearAll}
            />
          </div>
        </aside>

        {/* Main Catalogue Column */}
        <section aria-label="Plant catalogue" className="min-w-0 flex-1">
          {/* Sticky search & controls on mobile */}
          <div className="sticky top-0 z-20 -mx-4 border-b border-[#e6e4dd] bg-[#faf9f4] px-4 py-3 sm:static sm:mx-0 sm:border-b-0 sm:bg-transparent sm:p-0">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <SearchBar
                value={query}
                onChange={setQuery}
                onClear={() => setQuery("")}
              />

              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsMobileFiltersOpen(true)}
                  className="inline-flex items-center gap-2 rounded-md border border-[#e6e4dd] bg-white px-3 py-2 text-sm font-medium text-[#2a422c] lg:hidden"
                >
                  <span>Filters</span>
                  {activeCount > 0 && (
                    <span className="rounded bg-[#2a422c] px-1.5 py-0.5 text-[11px] text-[#faf9f4]">
                      {activeCount}
                    </span>
                  )}
                </button>

                <SortSelect value={sortBy} onChange={setSortBy} />
              </div>
            </div>

            <ActiveFilters
              filters={{ query, environment, categories, availability }}
              onRemoveEnvironment={() => setEnvironment("all")}
              onRemoveCategory={handleToggleCategory}
              onRemoveAvailability={() => setAvailability("all")}
              onClearAll={handleClearAll}
            />
          </div>

          <div className="mt-4 mb-4 flex items-center justify-between text-xs text-[#4a4a44]">
            <p>
              Showing <span className="font-semibold text-[#2a422c]">{visiblePlants.length}</span>{" "}
              of {plants.length} plants
            </p>
            {sortBy !== "name-asc" && (
              <button
                type="button"
                onClick={() => setSortBy("name-asc")}
                className="underline underline-offset-2 hover:text-[#2a422c]"
              >
                Reset sort
              </button>
            )}
          </div>

          {visiblePlants.length === 0 ? (
            <EmptyState query={debouncedQuery} onClearFilters={handleClearAll} />
          ) : (
            <PlantGrid plants={visiblePlants} onEnquire={handleOpenEnquiry} />
          )}
        </section>
      </div>

      {/* Mobile / Tablet Bottom Sheet Filters */}
      {isMobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-black/40 lg:hidden"
          onClick={() => setIsMobileFiltersOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Filter plants"
        >
          <div
            className="max-h-[85vh] w-full overflow-y-auto rounded-t-lg border-t border-[#e6e4dd] bg-[#faf9f4] p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-semibold text-[#2a422c]">
                Filter stocklist
              </span>
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(false)}
                className="rounded-md border border-[#e6e4dd] bg-white px-3 py-1 text-xs font-medium text-[#2a422c]"
              >
                Done
              </button>
            </div>
            <FilterPanel
              filters={{ query, environment, categories, availability }}
              activeCount={activeCount}
              onEnvironmentChange={setEnvironment}
              onToggleCategory={handleToggleCategory}
              onAvailabilityChange={setAvailability}
              onClearAll={handleClearAll}
            />
          </div>
        </div>
      )}

      <EnquiryModal
        isOpen={isEnquiryOpen}
        plant={enquiryPlant}
        onClose={() => setIsEnquiryOpen(false)}
      />
      </div>
    </div>
  );
}
