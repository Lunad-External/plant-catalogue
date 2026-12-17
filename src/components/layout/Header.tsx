"use client";

/**
 * Renders: Top nursery bar, centered-logo header with search jump, cart drawer, and mobile menu.
 * Receives: Nothing required.
 * Calls: Focuses #catalogue-search on search icon click; opens cart drawer and MobileNav.
 * State: Local `isMobileMenuOpen` and `isCartOpen` booleans; reads cart items via useCart().
 */

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MobileNav } from "@/components/layout/MobileNav";
import { useCart } from "@/components/layout/CartProvider";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { items, totalCount, updateQuantity, removeFromCart, clearCart } =
    useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + (item.plant.price ?? 0) * item.quantity,
    0
  );

  function handleHeaderSearchClick() {
    if (pathname === "/") {
      const searchEl = document.getElementById("catalogue-search");
      if (searchEl) {
        searchEl.scrollIntoView({ behavior: "smooth", block: "center" });
        window.setTimeout(() => searchEl.focus(), 200);
      }
    } else {
      router.push("/#catalogue-controls");
    }
  }

  return (
    <>
      <div className="bg-[#2a422c] px-4 py-2 text-center text-xs font-medium tracking-wide text-[#faf9f4]">
        Free delivery on orders above ₹999 · Custom quotes for specimen trees
      </div>

      <header className="border-b border-[#e6e4dd] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 items-center px-4 py-3.5 sm:grid-cols-3 sm:px-6 lg:px-8">
          {/* Left: Contact Email (Desktop) */}
          <div className="hidden items-center gap-4 text-xs text-[#4a4a44] sm:flex">
            <a
              href="mailto:nursery@plantcatalogue.in"
              className="hover:text-[#2a422c] hover:underline"
            >
              nursery@plantcatalogue.in
            </a>
          </div>

          {/* Center (Left on Mobile): Brand Logo */}
          <div className="flex sm:justify-center">
            <Link
              href="/"
              className="flex items-center gap-2 text-[#2a422c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2a422c]"
            >
              <svg
                className="h-5 w-5 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
              </svg>
              <span className="text-sm font-semibold tracking-tight sm:text-base">
                PlantCatalogue
              </span>
            </Link>
          </div>

          {/* Right: Nav Links + Search Icon + Cart Button + Mobile Menu */}
          <div className="flex items-center justify-end gap-1.5 sm:gap-3.5">
            <nav aria-label="Primary" className="hidden items-center gap-5 sm:flex">
              <Link
                href="/"
                className={`text-sm transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2a422c] ${
                  pathname === "/" || pathname.startsWith("/plants")
                    ? "font-semibold text-[#2a422c] underline underline-offset-4"
                    : "text-[#4a4a44] hover:text-[#2a422c]"
                }`}
              >
                Catalogue
              </Link>
              <Link
                href="/enquiry"
                className={`text-sm transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2a422c] ${
                  pathname === "/enquiry"
                    ? "font-semibold text-[#2a422c] underline underline-offset-4"
                    : "text-[#4a4a44] hover:text-[#2a422c]"
                }`}
              >
                Enquiry
              </Link>
            </nav>

            {/* Header Search Icon */}
            <button
              type="button"
              onClick={handleHeaderSearchClick}
              aria-label="Jump to plant search"
              className="rounded-md border border-[#e6e4dd] bg-[#faf9f4] p-2 text-[#2a422c] transition-colors duration-150 ease-out hover:border-[#2a422c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2a422c]"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>

            {/* Cart Button */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open cart (${totalCount} items)`}
              className="relative rounded-md border border-[#e6e4dd] bg-[#faf9f4] p-2 text-[#2a422c] transition-colors duration-150 ease-out hover:border-[#2a422c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2a422c]"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {totalCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#b5563a] px-1 text-[10px] font-semibold text-white">
                  {totalCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              className="rounded-md border border-[#e6e4dd] bg-[#faf9f4] p-2 text-[#2a422c] sm:hidden"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <MobileNav
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Cart Drawer */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/40"
          onClick={() => setIsCartOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Plant cart"
        >
          <div
            className="flex h-full w-full max-w-sm flex-col border-l border-[#e6e4dd] bg-[#faf9f4] p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#e6e4dd] pb-3.5">
              <h2 className="text-base font-semibold text-[#1e3320]">
                Selected Plants ({totalCount})
              </h2>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart"
                className="rounded p-1 text-[#4a4a44] hover:text-[#1e3320]"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-start justify-center">
                <p className="text-sm font-medium text-[#1e3320]">
                  Your cart is empty
                </p>
                <p className="mt-1 text-xs text-[#4a4a44]">
                  Click &ldquo;Add to cart&rdquo; on any plant to collect items
                  for an order enquiry.
                </p>
              </div>
            ) : (
              <>
                <ul className="mt-4 flex-1 space-y-3 overflow-y-auto">
                  {items.map(({ plant, quantity }) => (
                    <li
                      key={plant.id}
                      className="flex items-center gap-3 rounded-md border border-[#e6e4dd] bg-white p-3"
                    >
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded bg-[#f2f0e8]">
                        <Image
                          src={plant.image}
                          alt={plant.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-[#1e3320]">
                          {plant.name}
                        </p>
                        <p className="text-xs text-[#4a4a44]">
                          {plant.price ? `₹${plant.price}` : "Request a quote"}
                        </p>
                        <div className="mt-1.5 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateQuantity(plant.id, quantity - 1)}
                            aria-label={`Decrease ${plant.name} quantity`}
                            className="h-6 w-6 rounded border border-[#e6e4dd] text-xs font-medium text-[#1e3320] hover:border-[#1e3320]"
                          >
                            -
                          </button>
                          <span className="text-xs font-medium text-[#1e3320]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(plant.id, quantity + 1)}
                            aria-label={`Increase ${plant.name} quantity`}
                            className="h-6 w-6 rounded border border-[#e6e4dd] text-xs font-medium text-[#1e3320] hover:border-[#1e3320]"
                          >
                            +
                          </button>
                          <button
                            type="button"
                            onClick={() => removeFromCart(plant.id)}
                            className="ml-auto text-[11px] text-[#b5563a] hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 border-t border-[#e6e4dd] pt-4">
                  <div className="flex items-center justify-between text-sm font-semibold text-[#1e3320]">
                    <span>Estimated subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={clearCart}
                      className="rounded-md border border-[#e6e4dd] bg-white px-3 py-2 text-xs font-medium text-[#4a4a44] hover:border-[#1e3320]"
                    >
                      Clear
                    </button>
                    <Link
                      href="/enquiry"
                      onClick={() => setIsCartOpen(false)}
                      className="flex-1 rounded-md bg-[#1e3320] px-4 py-2 text-center text-xs font-semibold text-[#faf9f4] hover:bg-[#355e3b]"
                    >
                      Proceed to enquiry
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
