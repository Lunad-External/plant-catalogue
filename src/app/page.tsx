import { PLANTS } from "@/data/plants";
import { CatalogueClient } from "@/components/catalogue/CatalogueClient";

export default function HomePage() {
  return <CatalogueClient plants={PLANTS} />;
}
