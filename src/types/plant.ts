export type EnvironmentType = "indoor" | "outdoor";

export type AvailabilityStatus = "in-stock" | "low-stock" | "out-of-stock";

export type PlantDifficulty = "easy" | "moderate" | "experienced";

export type PlantCategory =
  | "Tropical"
  | "Succulent"
  | "Flowering"
  | "Palm & Fern"
  | "Tree & Shrub"
  | "Herb";

export type SortOption = "name-asc" | "name-desc" | "price-asc" | "price-desc";

export interface Plant {
  id: string;
  name: string;
  slug: string;
  scientificName: string;
  category: PlantCategory;
  environment: EnvironmentType;
  light: string;
  water: string;
  petFriendly: boolean;
  availability: AvailabilityStatus;
  price?: number; // Price in INR
  priceOnRequest?: true;
  shortDescription: string;
  longDescription: string;
  image: string;
  size: string;
  difficulty: PlantDifficulty;
  rating: number;
  reviewCount: number;
}

export interface FilterState {
  query: string;
  environment: EnvironmentType | "all";
  categories: PlantCategory[];
  availability: AvailabilityStatus | "all";
}

export interface EnquiryValues {
  fullName: string;
  email: string;
  phone: string;
  message: string;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;
