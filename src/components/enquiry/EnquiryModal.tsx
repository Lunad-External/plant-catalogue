"use client";

/**
 * Renders: EnquiryForm inside an accessible Modal dialog.
 * Receives: `isOpen`, `plant`, `onClose`.
 * Calls: `onClose` when dismissed.
 * State: Stateless; keys EnquiryForm by plant id so attached plant resets cleanly.
 */

import { Plant } from "@/types/plant";
import { Modal } from "@/components/ui/Modal";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";

interface EnquiryModalProps {
  isOpen: boolean;
  plant: Plant | null;
  onClose: () => void;
}

export function EnquiryModal({ isOpen, plant, onClose }: EnquiryModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      title={plant ? `Enquire about ${plant.name}` : "Nursery enquiry"}
      onClose={onClose}
    >
      <EnquiryForm
        key={plant?.id ?? "general"}
        attachedPlantName={plant?.name}
        onDone={onClose}
      />
    </Modal>
  );
}
