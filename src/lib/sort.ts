import { Plant, SortOption } from "@/types/plant";

/**
 * Pure sort function.
 * Returns a new sorted array without mutating the input.
 * Deliberate decision: priceOnRequest items always sort to the end
 * in both ascending and descending price sorts so priced items stay comparable.
 */
export function sortPlants(plants: Plant[], sortBy: SortOption): Plant[] {
  return [...plants].sort((a, b) => {
    switch (sortBy) {
      case "name-asc":
        return a.name.localeCompare(b.name);
      case "name-desc":
        return b.name.localeCompare(a.name);
      case "price-asc": {
        const aPrice = a.priceOnRequest ? Number.POSITIVE_INFINITY : (a.price ?? Number.POSITIVE_INFINITY);
        const bPrice = b.priceOnRequest ? Number.POSITIVE_INFINITY : (b.price ?? Number.POSITIVE_INFINITY);
        if (aPrice === bPrice) return a.name.localeCompare(b.name);
        return aPrice - bPrice;
      }
      case "price-desc": {
        if (a.priceOnRequest && b.priceOnRequest) return a.name.localeCompare(b.name);
        if (a.priceOnRequest) return 1;
        if (b.priceOnRequest) return -1;
        return (b.price ?? 0) - (a.price ?? 0);
      }
      default:
        return 0;
    }
  });
}

export function formatPrice(plant: Pick<Plant, "price" | "priceOnRequest">): string {
  if (plant.priceOnRequest || plant.price === undefined) {
    return "Request a quote";
  }
  return `₹${plant.price}`;
}
