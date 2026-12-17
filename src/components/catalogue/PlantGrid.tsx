"use client";

/**
 * Renders: Responsive 1/2/3-column grid of PlantCard items.
 * Receives: `plants` array and `onEnquire` handler.
 * Calls: Passes `onEnquire` down to each PlantCard.
 * State: Stateless.
 */

import { Plant } from "@/types/plant";
import { PlantCard } from "@/components/catalogue/PlantCard";

interface PlantGridProps {
  plants: Plant[];
  onEnquire: (plant: Plant) => void;
}

export function PlantGrid({ plants, onEnquire }: PlantGridProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {plants.map((plant) => (
        <PlantCard key={plant.id} plant={plant} onEnquire={onEnquire} />
      ))}
    </div>
  );
}
