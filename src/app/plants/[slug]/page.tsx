import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PLANTS, getPlantBySlug } from "@/data/plants";
import { PlantDetail } from "@/components/plant/PlantDetail";

export function generateStaticParams() {
  return PLANTS.map((plant) => ({ slug: plant.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/plants/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const plant = getPlantBySlug(slug);

  if (!plant) {
    return { title: "Plant not found" };
  }

  return {
    title: plant.name,
    description: plant.shortDescription,
    openGraph: {
      title: `${plant.name} — PlantCatalogue`,
      description: plant.shortDescription,
      images: [{ url: plant.image, alt: plant.name }],
    },
  };
}

const SCHEMA_AVAILABILITY = {
  "in-stock": "https://schema.org/InStock",
  "low-stock": "https://schema.org/LimitedAvailability",
  "out-of-stock": "https://schema.org/OutOfStock",
} as const;

async function PlantDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const plant = getPlantBySlug(slug);

  if (!plant) {
    notFound();
  }

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: plant.name,
    description: plant.longDescription,
    image: plant.image,
    category: plant.category,
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      ...(plant.price !== undefined ? { price: plant.price } : {}),
      availability: SCHEMA_AVAILABILITY[plant.availability],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <PlantDetail plant={plant} />
    </>
  );
}

export default function PlantDetailPage({
  params,
}: PageProps<"/plants/[slug]">) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 text-sm text-[#2f332e] sm:px-6">
          Loading plant details…
        </div>
      }
    >
      <PlantDetailContent params={params} />
    </Suspense>
  );
}
