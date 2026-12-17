/**
 * Renders: Structured 3-column nursery footer with working links, hours, and contact email.
 * Receives: No props.
 * Calls: Nothing.
 * State: Stateless server-compatible component.
 */

import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#e6e4dd] bg-[#1e3320] text-[#e6e4dd]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Column 1: Brand & Address */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[#faf9f4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#faf9f4]"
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
            <p className="mt-3 max-w-[36ch] text-xs leading-relaxed text-[#d8dfd8]">
              Nursery-grown indoor plants, succulents, herbs, and courtyard
              trees potted for Indian homes and workspaces.
            </p>
            <p className="mt-3 text-xs text-[#d8dfd8]">
              Indiranagar, Bengaluru, India
            </p>
            <a
              href="mailto:nursery@plantcatalogue.in"
              className="mt-1 inline-block text-xs font-medium text-[#faf9f4] underline underline-offset-4 hover:text-white"
            >
              nursery@plantcatalogue.in
            </a>
          </div>

          {/* Column 2: Working Navigation & Featured Plants */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#faf9f4]">
              Catalogue
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-[#d8dfd8]">
              <li>
                <Link href="/" className="hover:text-[#faf9f4] hover:underline">
                  All plants stocklist
                </Link>
              </li>
              <li>
                <Link
                  href="/plants/monstera-deliciosa"
                  className="hover:text-[#faf9f4] hover:underline"
                >
                  Monstera Deliciosa
                </Link>
              </li>
              <li>
                <Link
                  href="/plants/fiddle-leaf-fig"
                  className="hover:text-[#faf9f4] hover:underline"
                >
                  Fiddle Leaf Fig
                </Link>
              </li>
              <li>
                <Link
                  href="/plants/mediterranean-olive-tree"
                  className="hover:text-[#faf9f4] hover:underline"
                >
                  Mediterranean Olive Tree
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Nursery Hours & Direct Enquiry */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#faf9f4]">
              Nursery &amp; Enquiries
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-[#d8dfd8]">
              Monday – Saturday: 9:00 AM – 6:30 PM
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#d8dfd8]">
              Bulk orders and specimen tree quotes answered within one working
              day.
            </p>
            <Link
              href="/enquiry"
              className="mt-4 inline-block rounded-full bg-[#faf9f4] px-4 py-2 text-xs font-semibold text-[#1e3320] transition-colors duration-150 ease-out hover:bg-white"
            >
              Send an enquiry
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#faf9f4]/20 pt-6 text-xs text-[#d8dfd8] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 PlantCatalogue Nursery</p>
          <a
            href="#main-content"
            className="hover:text-[#faf9f4] hover:underline"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
