"use client";

/**
 * Renders: Single plant card with rating, link to `/plants/[slug]`, Add to cart, and Enquire button.
 * Receives: `plant` and `onEnquire`.
 * Calls: `addToCart(plant)` from CartProvider; `onEnquire(plant)` for quotes/enquiries.
 * State: Reads cart quantity for this plant from useCart().
 */

import Image from "next/image";
import Link from "next/link";
import { Plant } from "@/types/plant";
import { AvailabilityBadge } from "@/components/plant/AvailabilityBadge";
import { PriceTag } from "@/components/plant/PriceTag";
import { StarRating } from "@/components/plant/StarRating";
import { useCart } from "@/components/layout/CartProvider";

interface PlantCardProps {
  plant: Plant;
  onEnquire: (plant: Plant) => void;
}

export function PlantCard({ plant, onEnquire }: PlantCardProps) {
  const { items, addToCart } = useCart();
  const cartItem = items.find((item) => item.plant.id === plant.id);
  const isOutOfStock = plant.availability === "out-of-stock";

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

      <h2 className="mt-2 text-base font-semibold text-[#1e3320]">
        <Link
          href={`/plants/${plant.slug}`}
          className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e3320]"
        >
          {plant.name}
        </Link>
      </h2>
      <p className="text-xs italic text-[#4a4a44]">{plant.scientificName}</p>

      <div className="mt-2">
        <StarRating rating={plant.rating} reviewCount={plant.reviewCount} />
      </div>

      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4a4a44]">
        {plant.shortDescription}
      </p>

      <div className="mt-auto mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#e6e4dd] pt-3.5">
        <PriceTag price={plant.price} priceOnRequest={plant.priceOnRequest} />

        <div className="flex items-center gap-1.5">
          {!plant.priceOnRequest && (
            <button
              type="button"
              disabled={isOutOfStock}
              onClick={() => addToCart(plant)}
              className="rounded-md bg-[#1e3320] px-3 py-1.5 text-xs font-medium text-[#faf9f4] transition-colors duration-150 ease-out hover:bg-[#355e3b] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {cartItem ? `Added (${cartItem.quantity})` : "Add to cart"}
            </button>
          )}
          <button
            type="button"
            onClick={() => onEnquire(plant)}
            className="rounded-md border border-[#e6e4dd] bg-[#faf9f4] px-2.5 py-1.5 text-xs font-medium text-[#1e3320] transition-colors duration-150 ease-out hover:border-[#1e3320]"
          >
            {plant.priceOnRequest ? "Request quote" : "Enquire"}
          </button>
        </div>
      </div>
    </article>
  );
}
