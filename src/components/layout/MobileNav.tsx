"use client";

/**
 * Renders: Slide-over mobile navigation drawer.
 * Receives: `isOpen` and `onClose`.
 * Calls: `onClose` on Escape key or link click.
 * State: Stateless; controlled by Header.
 */

import { useEffect } from "react";
import Link from "next/link";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  useLockBodyScroll(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/35 sm:hidden"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div
        className="h-full w-64 border-l border-[#e6e4dd] bg-[#faf9f4] p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#e6e4dd] pb-3">
          <span className="text-sm font-semibold text-[#2a422c]">Menu</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded-md p-1 text-[#4a4a44] hover:text-[#2a422c]"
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

        <nav aria-label="Mobile" className="mt-4 flex flex-col gap-3">
          <Link
            href="/"
            onClick={onClose}
            className="rounded-md px-2 py-2 text-sm font-medium text-[#2a422c] hover:bg-white"
          >
            Catalogue
          </Link>
          <Link
            href="/enquiry"
            onClick={onClose}
            className="rounded-md px-2 py-2 text-sm font-medium text-[#2a422c] hover:bg-white"
          >
            Submit an enquiry
          </Link>
        </nav>
      </div>
    </div>
  );
}
