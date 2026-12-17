/**
 * Renders: Status badge for plant stock availability.
 * Receives: `status` ("in-stock" | "low-stock" | "out-of-stock").
 * Calls: Nothing.
 * State: Stateless.
 */

import { AvailabilityStatus } from "@/types/plant";

interface AvailabilityBadgeProps {
  status: AvailabilityStatus;
}

const STATUS_META: Record<
  AvailabilityStatus,
  { label: string; className: string }
> = {
  "in-stock": {
    label: "In stock",
    className: "border-[#c8d8c9] bg-[#eef4ee] text-[#2a422c]",
  },
  "low-stock": {
    label: "Low stock",
    className: "border-[#e6d2b5] bg-[#fbf5ec] text-[#7c4d12]",
  },
  "out-of-stock": {
    label: "Out of stock",
    className: "border-[#e6c8c0] bg-[#fdf2ef] text-[#b5563a]",
  },
};

export function AvailabilityBadge({ status }: AvailabilityBadgeProps) {
  const meta = STATUS_META[status];
  return (
    <span
      className={`inline-block rounded border px-2 py-0.5 text-[11px] font-medium ${meta.className}`}
    >
      {meta.label}
    </span>
  );
}
