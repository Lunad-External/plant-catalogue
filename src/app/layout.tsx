import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartProvider } from "@/components/layout/CartProvider";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "PlantCatalogue — Indoor & Outdoor Nursery Plants",
    template: "%s — PlantCatalogue",
  },
  description:
    "Browse 14 nursery-grown indoor and outdoor plants with care notes, INR pricing, and direct enquiry.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-[#f5f7f5] text-[#2f332e]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#2a422c] focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-[#faf9f4]"
        >
          Skip to content
        </a>
        <CartProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
