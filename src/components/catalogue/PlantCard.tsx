"use client";

/**
 * Renders: Single plant card linking to `/plants/[slug]` with a quick Enquire button.
 * Receives: `plant` and `onEnquire`.
 * Calls: `onEnquire(plant)` when the Enquire button is clicked.
 * State: Stateless.
 */

import Image from "next/image";
import Link from "next/link";
import { Plant } from "@/types/plant";
import { AvailabilityBadge } from "@/components/plant/AvailabilityBadge";
import { PriceTag } from "@/components/plant/PriceTag";

interface PlantCardProps {
  plant: Plant;
  onEnquire: (plant: Plant) => void;
}

export function PlantCard({ plant, onEnquire }: PlantCardProps) {
  return (
    <article className="group flex flex-col rounded-lg border border-[#e6e4dd] bg-white p-4 transition-shadow duration-150 ease-out hover:shadow-sm">
      <Link
        href={`/plants/${plant.slug}`}
        className="block overflow-hidden rounded-md bg-[#f2f0e8]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={plant.image}
            alt={`${plant.name} (${plant.scientificName})`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-200 ease-out group-hover:-translate-y-1"
          />
        </div>
      </Link>

      <div className="mt-3.5 flex items-center justify-between gap-2">
        <span className="text-[11px] font-medium uppercase tracking-wider text-[#4a4a44] -mr-[0.05em]">
          {plant.category} · {plant.environment}
        </span>
        <AvailabilityBadge status={plant.availability} />
      </div>

      <h2 className="mt-2 text-base font-semibold text-[#2a422c]">
        <Link
          href={`/plants/${plant.slug}`}
          className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2a422c]"
        >
          {plant.name}
        </Link>
      </h2>
      <p className="text-xs italic text-[#4a4a44]">{plant.scientificName}</p>

      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4a4a44]">
        {plant.shortDescription}
      </p>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#e6e4dd] pt-3.5 mt-4">
        <PriceTag price={plant.price} priceOnRequest={plant.priceOnRequest} />

        <button
          type="button"
          onClick={() => onEnquire(plant)}
          className="rounded-md border border-[#e6e4dd] bg-[#faf9f4] px-3 py-1.5 text-xs font-medium text-[#2a422c] transition-colors duration-150 ease-out hover:border-[#2a422c] hover:bg-[#2a422c] hover:text-[#faf9f4]"
        >
          {plant.priceOnRequest ? "Request quote" : "Enquire"}
        </button>
      </div>
    </article>
  );
}
