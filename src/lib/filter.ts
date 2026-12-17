import { FilterState, Plant } from "@/types/plant";

/**
 * Pure filter function.
 * Matches plants against search query (name + scientificName) and all three
 * combinable filter groups (environment, categories, availability).
 */
export function filterPlants(plants: Plant[], filters: FilterState): Plant[] {
  const normalizedQuery = filters.query.trim().replace(/\s+/g, " ").toLowerCase();

  return plants.filter((plant) => {
    const matchesQuery =
      normalizedQuery === "" ||
      plant.shortDescription.toLowerCase().includes(normalizedQuery)||
      plant.name.toLowerCase().includes(normalizedQuery) ||
      plant.scientificName.toLowerCase().includes(normalizedQuery);

    const matchesEnvironment =
      filters.environment === "all" ||
      plant.environment === filters.environment;

    const matchesCategory =
      filters.categories.length === 0 ||
      filters.categories.includes(plant.category);

    const matchesAvailability =
      filters.availability === "all" ||
      plant.availability === filters.availability;

    return (
      matchesQuery &&
      matchesEnvironment &&
      matchesCategory &&
      matchesAvailability
    );
  });
}

export function countActiveFilters(filters: FilterState): number {
  return (
    (filters.environment !== "all" ? 1 : 0) +
    filters.categories.length +
    (filters.availability !== "all" ? 1 : 0)
  );
}
