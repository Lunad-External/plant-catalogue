import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getPlantBySlug } from "@/data/plants";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";

export const metadata: Metadata = {
  title: "Enquiry",
  description:
    "Send a plant availability, bulk order, or custom quote enquiry to PlantCatalogue Nursery.",
};

async function EnquiryWithPlant({
  searchParams,
}: {
  searchParams: Promise<{ plant?: string }>;
}) {
  const { plant: plantSlug } = await searchParams;
  const attachedPlant = plantSlug ? getPlantBySlug(plantSlug) : undefined;
  return <EnquiryForm attachedPlantName={attachedPlant?.name} />;
}

export default function EnquiryPage({
  searchParams,
}: {
  searchParams: Promise<{ plant?: string }>;
}) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#4a4a44]">
        <Link href="/" className="hover:text-[#2a422c] hover:underline">
          Catalogue
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span className="text-[#2a422c]">Enquiry</span>
      </nav>

      <h1 className="text-2xl font-semibold tracking-tight text-[#2a422c] sm:text-3xl">
        Nursery Enquiry
      </h1>
      <p className="mt-2 max-w-[65ch] text-sm text-[#4a4a44]">
        Ask about current pot sizes, delivery scheduling, or specimen pricing.
      </p>

      <div className="mt-6 rounded-lg border border-[#e6e4dd] bg-white p-6">
        <Suspense fallback={<EnquiryForm />}>
          <EnquiryWithPlant searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
