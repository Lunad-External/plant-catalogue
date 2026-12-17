"use client";

/**
 * Renders: Top nursery bar, centered-logo header with search jump button and mobile menu.
 * Receives: Nothing required.
 * Calls: Focuses #catalogue-search on search icon click; toggles MobileNav.
 * State: Local `isMobileMenuOpen` boolean.
 */

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MobileNav } from "@/components/layout/MobileNav";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
        Nursery-grown indoor &amp; outdoor plants · Custom quotes available for specimen sizes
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
              <span className="text-base font-semibold tracking-tight">
                PlantCatalogue
              </span>
            </Link>
          </div>

          {/* Right: Nav Links + Search Icon + Mobile Menu */}
          <div className="flex items-center justify-end gap-3 sm:gap-4">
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
    </>
  );
}
