/**
 * Renders: Formatted INR price or "Request a quote" label.
 * Receives: `price`, `priceOnRequest`, and optional `size` ("sm" | "lg").
 * Calls: formatPrice() from lib/sort.
 * State: Stateless.
 */

import { formatPrice } from "@/lib/sort";

interface PriceTagProps {
  price?: number;
  priceOnRequest?: true;
  size?: "sm" | "lg";
}

export function PriceTag({
  price,
  priceOnRequest,
  size = "sm",
}: PriceTagProps) {
  const text = formatPrice({ price, priceOnRequest });
  const isQuote = Boolean(priceOnRequest || price === undefined);

  if (isQuote) {
    return (
      <span
        className={`font-medium text-[#b5563a] ${
          size === "lg" ? "text-lg" : "text-xs"
        }`}
      >
        {text}
      </span>
    );
  }

  return (
    <span
      className={`font-semibold text-[#2a422c] ${
        size === "lg" ? "text-xl" : "text-sm"
      }`}
    >
      {text}
    </span>
  );
}
