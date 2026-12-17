"use client";

/**
 * Renders: Full plant detail page content with image, descriptions, care table, price, and enquiry modal trigger.
 * Receives: `plant` (Plant).
 * Calls: Opens EnquiryModal for this plant.
 * State: Local `isEnquiryOpen` boolean.
 */

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plant } from "@/types/plant";
import { AvailabilityBadge } from "@/components/plant/AvailabilityBadge";
import { PriceTag } from "@/components/plant/PriceTag";
import { CareMeta } from "@/components/plant/CareMeta";
import { EnquiryModal } from "@/components/enquiry/EnquiryModal";

interface PlantDetailProps {
  plant: Plant;
}

export function PlantDetail({ plant }: PlantDetailProps) {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#4a4a44]">
        <Link href="/" className="hover:text-[#2a422c] hover:underline">
          Catalogue
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span className="text-[#2a422c]">{plant.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#e6e4dd] bg-[#f2f0e8]">
            <Image
              src={plant.image}
              alt={`${plant.name} (${plant.scientificName})`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-medium uppercase tracking-wider text-[#3f6b45] -mr-[0.05em]">
              {plant.category}
            </span>
            <AvailabilityBadge status={plant.availability} />
          </div>

          <h1 className="mt-2.5 text-2xl font-semibold tracking-tight text-[#2a422c] sm:text-3xl">
            {plant.name}
          </h1>
          <p className="mt-1 text-sm italic text-[#4a4a44]">
            {plant.scientificName}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-y border-[#e6e4dd] py-4">
            <PriceTag
              price={plant.price}
              priceOnRequest={plant.priceOnRequest}
              size="lg"
            />

            <button
              type="button"
              onClick={() => setIsEnquiryOpen(true)}
              className="w-full rounded-md bg-[#2a422c] px-5 py-2.5 text-sm font-medium text-[#faf9f4] transition-colors duration-150 ease-out hover:bg-[#3f6b45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2a422c] sm:w-auto"
            >
              {plant.priceOnRequest ? "Request a quote" : "Enquire about this plant"}
            </button>
          </div>

          <div className="mt-6 space-y-3 max-w-[65ch] text-sm leading-relaxed text-[#4a4a44]">
            <p className="font-medium text-[#2a422c]">{plant.shortDescription}</p>
            <p>{plant.longDescription}</p>
          </div>

          <section aria-label="Care specifications" className="mt-8">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#2a422c] -mr-[0.05em]">
              Care &amp; Sizing
            </h2>
            <CareMeta
              light={plant.light}
              water={plant.water}
              size={plant.size}
              difficulty={plant.difficulty}
              petFriendly={plant.petFriendly}
              environment={plant.environment}
            />
          </section>
        </div>
      </div>

      <EnquiryModal
        isOpen={isEnquiryOpen}
        plant={plant}
        onClose={() => setIsEnquiryOpen(false)}
      />
    </div>
  );
}
